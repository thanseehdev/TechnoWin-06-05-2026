import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#0a0a0a] text-gray-600 dark:text-gray-300 pt-20 pb-10 border-t border-secondary/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Company Info */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2">
              <span className="text-2xl font-extrabold tracking-wider text-secondary dark:text-white">
                TECHNO <span className="text-primary">WIN</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed">
              Leading manufacturer and installer of premium uPVC windows and doors. Crafted for decades, installed with perfection.
            </p>
            <div className="flex items-center gap-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/technowinupvc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary/5 dark:bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300"
              >
                <FaInstagram className="w-5 h-5" />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/profile.php?id=100075863454520"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary/5 dark:bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300"
              >
                <FaFacebookF className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-secondary dark:text-white font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Gallery', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm hover:text-primary transition-colors flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 text-primary/0 group-hover:text-primary transition-all -ml-5 group-hover:ml-0 opacity-0 group-hover:opacity-100" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-secondary dark:text-white font-bold mb-6 uppercase tracking-wider">Products</h4>
            <ul className="space-y-3">
              <li><a href="#products-windows" className="text-sm hover:text-primary transition-colors">uPVC Sliding Windows</a></li>
              <li><a href="#products-windows" className="text-sm hover:text-primary transition-colors">uPVC Casement Windows</a></li>
              <li><a href="#products-doors" className="text-sm hover:text-primary transition-colors">uPVC Sliding Doors</a></li>
              <li><a href="#products-doors" className="text-sm hover:text-primary transition-colors">uPVC French Doors</a></li>
              <li><a href="#products-windows" className="text-sm hover:text-primary transition-colors">Tilt & Turn Windows</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-secondary dark:text-white font-bold mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Street no 16, Velliyamparamba, Mattannur PO<br />Kannur, Kerela 670702</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 8547946367<br />+91 9061317516</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@technowin.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-secondary/10 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} TECHNO WIN. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-secondary dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary dark:hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
