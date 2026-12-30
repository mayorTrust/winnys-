const Order = require('../models/Order');
const Product = require('../models/Product');
const MenuItem = require('../models/MenuItem');
const ContactEnquiry = require('../models/ContactEnquiry');
const CateringEnquiry = require('../models/CateringEnquiry');
const Customer = require('../models/Customer');

async function getDashboardSummary(req, res, next) {
  try {
    const [
      totalOrders,
      paidOrdersAgg,
      pendingOrdersCount,
      productCount,
      menuItemCount,
      customerCount,
      lowStockProducts,
      recentOrders,
      recentContactEnquiries,
      recentCateringEnquiries,
      openContactCount,
      openCateringCount,
    ] = await Promise.all([
      Order.countDocuments(),
      Order.aggregate([
        { $match: { paymentStatus: 'paid' } },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$totalAmount' },
            paidOrderCount: { $sum: 1 },
          },
        },
      ]),
      Order.countDocuments({ status: { $in: ['pending', 'confirmed', 'preparing'] } }),
      Product.countDocuments(),
      MenuItem.countDocuments(),
      Customer.countDocuments(),
      Product.find({ $expr: { $lte: ['$stock', '$lowStockThreshold'] } })
        .sort({ stock: 1 })
        .limit(10)
        .select('name categoryName stock lowStockThreshold price thumbnail')
        .lean(),
      Order.find().sort({ createdAt: -1 }).limit(8).lean(),
      ContactEnquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
      CateringEnquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
      ContactEnquiry.countDocuments({ status: { $in: ['new', 'in_progress'] } }),
      CateringEnquiry.countDocuments({ status: { $in: ['new', 'contacted', 'quoted'] } }),
    ]);

    const salesSummary = paidOrdersAgg[0] || { totalRevenue: 0, paidOrderCount: 0 };

    return res.json({
      success: true,
      data: {
        metrics: {
          totalOrders,
          paidOrders: salesSummary.paidOrderCount,
          pendingOrders: pendingOrdersCount,
          totalSalesRevenue: salesSummary.totalRevenue,
          productCount,
          menuItemCount,
          customerCount,
          lowStockCount: lowStockProducts.length,
          openEnquiriesCount: openContactCount + openCateringCount,
        },
        lowStockProducts,
        recentOrders,
        recentEnquiries: {
          contact: recentContactEnquiries,
          catering: recentCateringEnquiries,
        },
      },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getDashboardSummary };
