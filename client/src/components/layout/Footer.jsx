import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { WinnysLogo } from '../../assets/icons/WinnysLogo';
import { BUSINESS_INFO } from '../../config/businessConfig';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export function Footer() {
  const year = new Date().getFullYear();
  const { location, contacts, socials } = BUSINESS_INFO;

  return (
    <footer className="border-t border-winnys-border bg-winnys-charcoal text-white">
      <div className="container-winnys py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <WinnysLogo variant="light" showSubtitle />
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              WINNYS brings everyday retail shopping at Winnys Mart and freshly prepared African
              &amp; Chinese dining and catering at Winny&apos;s Meals together at Winnys Plaza,
              Magbon, Lagos.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl({ service: 'general' })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-winnys-red"
              >
                <MessageCircle className="h-4 w-4 text-winnys-yellow" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><Link to="/" className="hover:text-winnys-yellow transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-winnys-yellow transition-colors">About Us</Link></li>
              <li><Link to="/mart" className="hover:text-winnys-yellow transition-colors">Winnys Mart</Link></li>
              <li><Link to="/meals" className="hover:text-winnys-yellow transition-colors">Winny&apos;s Meals</Link></li>
              <li><Link to="/catering" className="hover:text-winnys-yellow transition-colors">Catering</Link></li>
              <li><Link to="/contact" className="hover:text-winnys-yellow transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Divisions */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><Link to="/mart/products" className="hover:text-winnys-yellow transition-colors">Supermarket Catalogue</Link></li>
              <li><Link to="/meals?category=African%20Cuisine" className="hover:text-winnys-yellow transition-colors">African Cuisine</Link></li>
              <li><Link to="/meals?category=Chinese%20Cuisine" className="hover:text-winnys-yellow transition-colors">Chinese Cuisine</Link></li>
              <li><Link to="/meals?category=Pastries" className="hover:text-winnys-yellow transition-colors">Snacks &amp; Pastries</Link></li>
              <li><Link to="/catering" className="hover:text-winnys-yellow transition-colors">Outdoor &amp; Corporate Catering</Link></li>
              <li><Link to="/catering" className="hover:text-winnys-yellow transition-colors">Bulk Soup Orders</Link></li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Visit WINNYS
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-winnys-yellow" />
                <span>{location.fullAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-winnys-yellow" />
                <span>
                  {contacts.martPhone || 'Official telephone pending management confirmation'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-winnys-yellow" />
                <span>
                  {contacts.email || 'Official email pending management confirmation'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-winnys-yellow" />
                <span>{contacts.hoursMart}</span>
              </li>
            </ul>

            {(socials.instagram || socials.facebook || socials.twitter) && (
              <div className="mt-5 flex items-center gap-4 text-xs text-white/70">
                {socials.instagram && (
                  <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-winnys-yellow">
                    Instagram
                  </a>
                )}
                {socials.facebook && (
                  <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-winnys-yellow">
                    Facebook
                  </a>
                )}
                {socials.twitter && (
                  <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-winnys-yellow">
                    X / Twitter
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>&copy; {year} WINNYS (Winnys Mart &amp; Winny&apos;s Meals). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
