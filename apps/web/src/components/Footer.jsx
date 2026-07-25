import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Facebook, Instagram, Download } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/#features' },
    { name: 'For Pharmacies', path: '/#pharmacies' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms of Service', path: '/terms-of-service' },
    { name: 'Delete Account Request', path: '/delete-account' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/company/pillpointer/' },
    { name: 'Twitter', icon: Twitter, url: 'https://x.com/PillPointer_in' },
    { name: 'Facebook', icon: Facebook, url: 'https://www.facebook.com/profile.php?id=61590335222206' },
    { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/pillpointer.in?igsh=Z2d0bjc5eGgxZjR0' },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand Section */}
          <div className="md:col-span-12 lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center gap-2.5 transition-all duration-200 hover:opacity-80 w-fit">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground overflow-hidden">
                <img 
                  src="https://horizons-cdn.hostinger.com/4dc3848b-afbb-421d-82ee-cb0635979a1a/abb5330dda6ef796d549bf0a40ca685c.jpg" 
                  alt="PillPointer logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">PillPointer</span>
            </Link>
            <p className="text-lg font-medium text-primary-foreground/90">
              PillPointer is not just an app, it's your health companion.
            </p>
            <div className="flex gap-4 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:-translate-y-1"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Pillars */}
          <div className="md:col-span-4 lg:col-span-4 space-y-6">
            <span className="text-sm font-bold tracking-wider uppercase text-primary">Our Mission</span>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/90">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Connecting Communities With Care
              </li>
              <li className="flex items-center gap-3 text-white/90">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Stronger Pharmacies Stronger Tomorrow
              </li>
              <li className="flex items-center gap-3 text-white/90">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Better Access. Better Health.
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 lg:col-span-2 space-y-6">
            <span className="text-sm font-bold tracking-wider uppercase text-primary">Quick Links</span>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-white/80 hover:text-primary transition-colors duration-200 w-fit"
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="https://play.google.com/store/apps/details?id=com.pillpointer.pharmacy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors duration-200 w-fit mt-2"
              >
                <Download className="h-4 w-4" />
                Download App
              </a>
            </nav>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-4 lg:col-span-2 space-y-6">
            <span className="text-sm font-bold tracking-wider uppercase text-primary">Support & Legal</span>
            <nav className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-white/80 hover:text-primary transition-colors duration-200 w-fit"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/60">
            © {currentYear} PillPointer. All rights reserved.
          </p>
          <p className="text-sm text-white/60">
            Designed for better healthcare access.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;