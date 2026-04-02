import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  Send,
  MapPin,
  HelpCircle,
  FileText,
  Shield,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="grid md:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <h1 className="text-2xl font-bold mb-4">FashionStore</h1>
            <p className="text-neutral-500 text-sm leading-relaxed">Redefining luxury through ethical craftsmanship since 2024.</p>
          </div>

          {/* Follow Us */}
          <div>
            <h2 className="font-semibold mb-4">Follow Us</h2>

            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <Instagram size={18}/> TikTok
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <Instagram size={18}/> Instagram
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <Twitter size={18}/> Twitter
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <Facebook size={18}/> Facebook
              </li>
            </ul>
          </div>

          {/* Customer Services */}
          <div>
            <h2 className="font-semibold mb-4">CUSTOMER SERVICES</h2>

            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <HelpCircle size={18}/> Online exchange policy
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <FileText size={18}/> Privacy Policy
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <Shield size={18}/> FAQs & guides
              </li>

              <li className="flex items-center gap-2 hover:text-white cursor-pointer">
                <MapPin size={18}/> Find a store
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-semibold mb-4">Contact Us</h2>

            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2">
                <Mail size={18}/> info@gmail.com
              </li>

              <li className="flex items-center gap-2">
                <Phone size={18}/> +855 123 456
              </li>

              <li className="flex items-center gap-2">
                <Send size={18}/> Telegram
              </li>
            </ul>
          </div>

        </div>

        {/* Payment */}
        <div className="mt-10">
          <h2 className="mb-4 text-lg">We Accept</h2>

          <div className="flex flex-wrap gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/ABA_logo.svg" className="h-8"/>
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" className="h-8"/>
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-8"/>
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/UnionPay_logo.svg" className="h-8"/>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400 text-sm">
          @FashionStore All right reserved
        </div>

      </div>
    </footer>
  );
}