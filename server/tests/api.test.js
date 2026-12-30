const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

process.env.NODE_ENV = 'test';
process.env.USE_MEMORY_DB = 'true';
process.env.JWT_SECRET = 'winnys_test_secret_key_for_ci_verification_2026';
process.env.ADMIN_SEED_EMAIL = 'admin@winnys.ng';
process.env.ADMIN_SEED_PASSWORD = 'ChangeMeNow!2026';
delete process.env.PAYSTACK_SECRET_KEY; // Test simulation flow

const app = require('../app');
const { connectDB, disconnectDB } = require('../config/db');
const { ensureSeedData } = require('../utils/seedData');
const Inventory = require('../models/Inventory');

describe('WINNYS Full-Stack API Integration Tests', () => {
  let adminToken = '';
  let sampleProduct = null;
  let sampleMeal = null;

  before(async () => {
    await connectDB();
    await ensureSeedData();
  });

  after(async () => {
    await disconnectDB();
  });

  it('GET /api/health returns service status ok', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, 'ok');
  });

  it('GET /api/products supports search, category filtering, and price sorting', async () => {
    const allRes = await request(app).get('/api/products?sort=price_asc');
    assert.equal(allRes.status, 200);
    assert.ok(allRes.body.data.length >= 10);
    sampleProduct = allRes.body.data[0];

    // Verify ascending price sort
    for (let i = 1; i < allRes.body.data.length; i++) {
      assert.ok(allRes.body.data[i].price >= allRes.body.data[i - 1].price);
    }

    const catRes = await request(app).get('/api/products?category=Groceries');
    assert.equal(catRes.status, 200);
    assert.ok(catRes.body.data.length >= 1);
    assert.ok(catRes.body.data.every((p) => p.categoryName === 'Groceries'));

    const detailRes = await request(app).get(`/api/products/${sampleProduct.slug}`);
    assert.equal(detailRes.status, 200);
    assert.equal(detailRes.body.data._id, sampleProduct._id);
  });

  it('GET /api/menu returns Winny\'s Meals items and filters by category', async () => {
    const res = await request(app).get('/api/menu?category=African%20Cuisine');
    assert.equal(res.status, 200);
    assert.ok(res.body.data.length >= 2);
    sampleMeal = res.body.data[0];
  });

  it('Blocks unauthenticated access to all protected admin endpoints', async () => {
    const endpoints = [
      { method: 'get', path: '/api/dashboard/summary' },
      { method: 'get', path: '/api/orders' },
      { method: 'get', path: '/api/enquiries/admin' },
      { method: 'post', path: '/api/products' },
      { method: 'post', path: '/api/menu' },
    ];

    for (const ep of endpoints) {
      const res = await request(app)[ep.method](ep.path);
      assert.equal(res.status, 401, `Expected 401 for ${ep.method.toUpperCase()} ${ep.path}`);
    }
  });

  it('Authenticates admin via JWT and rejects invalid credentials', async () => {
    const badRes = await request(app)
      .post('/api/auth/admin/login')
      .send({ email: 'admin@winnys.ng', password: 'WrongPassword!' });
    assert.equal(badRes.status, 401);

    const okRes = await request(app)
      .post('/api/auth/admin/login')
      .send({ email: 'admin@winnys.ng', password: 'ChangeMeNow!2026' });
    assert.equal(okRes.status, 200);
    assert.ok(okRes.body.token);
    assert.equal(okRes.body.admin.email, 'admin@winnys.ng');
    adminToken = okRes.body.token;

    const meRes = await request(app)
      .get('/api/auth/admin/me')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.admin.role, 'superadmin');
  });

  it('Admin can create, update, and delete Mart products and sync Inventory', async () => {
    const createRes = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Premium Palm Oil (1L)',
        categoryName: 'Groceries',
        description: 'Pure unrefined red palm oil for traditional Nigerian cooking.',
        price: 3500,
        unit: '1L Bottle',
        stock: 20,
      });
    assert.equal(createRes.status, 201);
    const createdId = createRes.body.data._id;

    const updateRes = await request(app)
      .put(`/api/products/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ price: 3800, stock: 25 });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.body.data.price, 3800);
    assert.equal(updateRes.body.data.stock, 25);

    const inv = await Inventory.findOne({ product: createdId });
    assert.equal(inv.quantityOnHand, 25);
    assert.ok(inv.history.length >= 2);

    const delRes = await request(app)
      .delete(`/api/products/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(delRes.status, 200);
  });

  it('Creates mixed Mart + Meals order, initializes & verifies Paystack payment, deducts stock, and updates dashboard sales', async () => {
    const initialStock = sampleProduct.stock;

    const orderRes = await request(app)
      .post('/api/orders')
      .send({
        customer: {
          fullName: 'Adaeze Okonkwo',
          email: 'adaeze@example.com',
          phone: '08012345678',
        },
        fulfillmentType: 'delivery',
        deliveryAddress: '12 Agunmo Road, Magbon, Lagos',
        paymentMethod: 'paystack',
        items: [
          { itemType: 'product', itemId: sampleProduct._id, quantity: 2 },
          { itemType: 'meal', itemId: sampleMeal._id, quantity: 1 },
        ],
      });

    assert.equal(orderRes.status, 201);
    const order = orderRes.body.data;
    const expectedSubtotal = sampleProduct.price * 2 + sampleMeal.price;
    assert.equal(order.division, 'mixed');
    assert.equal(order.subtotal, expectedSubtotal);
    assert.equal(order.deliveryFee, 1500);
    assert.equal(order.totalAmount, expectedSubtotal + 1500);
    assert.equal(order.paymentStatus, 'pending');

    // Initialize Paystack transaction
    const initRes = await request(app)
      .post('/api/payments/initialize')
      .send({ orderId: order._id });
    assert.equal(initRes.status, 200);
    assert.equal(initRes.body.data.reference, order.paymentReference);
    assert.ok(initRes.body.data.authorizationUrl);

    // Server-side verification
    const verifyRes = await request(app).get(
      `/api/payments/verify/${order.paymentReference}?simulateOutcome=success`
    );
    assert.equal(verifyRes.status, 200);
    assert.equal(verifyRes.body.verified, true);
    assert.equal(verifyRes.body.data.order.paymentStatus, 'paid');
    assert.equal(verifyRes.body.data.order.status, 'confirmed');

    // Stock deducted by 2
    const updatedProductRes = await request(app).get(`/api/products/${sampleProduct._id}`);
    assert.equal(updatedProductRes.body.data.stock, initialStock - 2);

    // Dashboard reflects real verified revenue
    const dashRes = await request(app)
      .get('/api/dashboard/summary')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(dashRes.status, 200);
    assert.equal(dashRes.body.data.metrics.paidOrders, 1);
    assert.equal(dashRes.body.data.metrics.totalSalesRevenue, order.totalAmount);
  });

  it('Validates and stores Contact & Catering enquiries and allows Admin status updates', async () => {
    const badContact = await request(app)
      .post('/api/enquiries/contact')
      .send({ fullName: 'A', email: 'not-an-email', subject: 'Hi', message: 'Short' });
    assert.equal(badContact.status, 400);

    const contactRes = await request(app)
      .post('/api/enquiries/contact')
      .send({
        enquiryType: 'customer_support',
        fullName: 'Chidi Balogun',
        email: 'chidi@example.com',
        phone: '08099990000',
        subject: 'Product stock enquiry',
        message: 'Do you currently stock 50kg bags of parboiled rice at Winnys Mart?',
      });
    assert.equal(contactRes.status, 201);

    const cateringRes = await request(app)
      .post('/api/enquiries/catering')
      .send({
        serviceType: 'bulk_soup',
        fullName: 'Funke Adeyemi',
        email: 'funke@example.com',
        phone: '08088887777',
        guestCount: 4,
        eventLocation: 'Oko-Afo, Lagos',
        details: 'Requesting 2 bowls of Egusi soup and 2 bowls of Efo Riro for Saturday pickup.',
      });
    assert.equal(cateringRes.status, 201);

    const adminEnqRes = await request(app)
      .get('/api/enquiries/admin')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(adminEnqRes.status, 200);
    assert.equal(adminEnqRes.body.data.contact.length, 1);
    assert.equal(adminEnqRes.body.data.catering.length, 1);

    const patchRes = await request(app)
      .patch(`/api/enquiries/admin/catering/${cateringRes.body.data._id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'quoted' });
    assert.equal(patchRes.status, 200);
    assert.equal(patchRes.body.data.status, 'quoted');
  });
});
