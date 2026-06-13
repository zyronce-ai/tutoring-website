import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaWhatsapp,
} from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker, HiClock } from 'react-icons/hi';

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#subjects', label: 'Subjects' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

const socialLinks = [
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">E</span>
              </div>
              <span className="text-xl font-bold text-white">
                Excel <span className="text-primary-400">Tutors</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Empowering students across India with quality education since
              2010. Small batches, experienced teachers, proven results.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <HiPhone className="mt-0.5 text-primary-400 flex-shrink-0" />
                <div>
                  <span className="text-gray-400 text-xs">Phone</span>
                  <p>+91-63539-60524</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaWhatsapp className="mt-0.5 text-green-400 flex-shrink-0" />
                <div>
                  <span className="text-gray-400 text-xs">WhatsApp</span>
                  <p>+91-63539-60524</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <HiMail className="mt-0.5 text-primary-400 flex-shrink-0" />
                <div>
                  <span className="text-gray-400 text-xs">Email</span>
                  <p>info@exceltutors.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <HiLocationMarker className="mt-0.5 text-primary-400 flex-shrink-0" />
                <div>
                  <span className="text-gray-400 text-xs">Address</span>
                  <p>B-7, Sector 14, Rohini, New Delhi - 110085</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <HiClock className="mt-0.5 text-primary-400 flex-shrink-0" />
                <div>
                  <span className="text-gray-400 text-xs">Hours</span>
                  <p>Mon-Fri 4-8 PM &middot; Sat 10-4 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div>
            <h4 className="text-white font-semibold mb-4">Find Us</h4>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps?q=B-7+Sector+14+Rohini+Delhi&output=embed"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Excel Tutors Location"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Excel Tutors. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
