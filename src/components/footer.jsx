import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative w-screen left-1/2 right-1/2 ml-[-50vw] mr-[-50vw] max-w-none 
             bg-gradient-to-b from-[#111111] to-[#1a1a1a] text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 border-b border-gray-700">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          {/* Left Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              About <span className="text-teal-400">Hotel Bookings</span>
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Explore the best hotels and destinations with our platform. We aim
              to make your booking experience seamless, affordable, and
              enjoyable for every traveler.
            </p>
          </div>

          {/* Center Section */}
          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-wide">
              Hotel Bookings
            </h2>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-600 transition"
              >
                <FaFacebookF className="text-gray-300 hover:text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-600 transition"
              >
                <FaTwitter className="text-gray-300 hover:text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-600 transition"
              >
                <FaInstagram className="text-gray-300 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className="md:text-right">
            <h3 className="text-white font-semibold text-lg mb-4">Contact</h3>
            <p className="text-sm text-gray-400">📞 +1-844-987-8700</p>
            <p className="text-sm text-gray-400 mt-1">
              ✉️ info@hotelbookings.com
            </p>
            <p className="text-sm text-gray-400 mt-1">
              📍 123 Main Street, Mexico City
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full bg-[#111111] text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Footer Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-400">
            <a href="#" className="hover:text-teal-400 transition">
              About Us
            </a>
            <a href="#" className="hover:text-teal-400 transition">
              Hotel Facilities
            </a>
            <a href="#" className="hover:text-teal-400 transition">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-teal-400 transition">
              Contact Us
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs md:text-sm text-gray-500">
            © {new Date().getFullYear()}{" "}
            <span className="text-teal-400 font-medium">Hotel Bookings</span>.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
