"use client"

import React from 'react'

const Footer = () => {
  return (
    <footer 
    className="bg-blue-700 text-white py-10 px-5"


    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div>
          <h1 className="text-2xl font-semibold mb-3">Work Manager</h1>
          <p className="text-sm text-gray-200">
            Manage your daily tasks efficiently with Work Manager.
            Stay organized, focused, and productive every single day.
          </p>
        </div>

        {/* Important Links */}
        <div>
          <h1 className="text-xl font-semibold mb-3">Important Links</h1>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-300 transition">LinkedIn</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition">GitHub</a></li>
            <li><a href="#" className="hover:text-yellow-300 transition">WhatsApp</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h1 className="text-xl font-semibold mb-3">Contact Us</h1>
          <p className="text-sm text-gray-200">Email: support@workmanager.com</p>
          <p className="text-sm text-gray-200">Phone: +91 98765 43210</p>
          <p className="text-sm text-gray-200">Location: New Delhi, India</p>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-400 mt-8 pt-4 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} Work Manager. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
