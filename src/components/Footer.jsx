import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white border-t py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-sm">
          <p>&copy; 2026 Stamp Collection</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-amber-600 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-amber-600 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
