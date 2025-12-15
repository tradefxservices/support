"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="https://tradefxservices.com" className="flex items-center">
              <Image
                src="https://i.ibb.co/DD1LBZdB/Untitled-design-4.png"
                alt="New TradeFx Services"
                width={150}
                height={40}
                className="w-auto h-10"
              />
            </a>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="https://tradefxservices.com" className="text-dark-blue hover:underline font-medium">
              Home
            </a>
            <Link href="/raise-ticket" className="text-dark-blue hover:underline font-medium">
              Raise a Support Request
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="inline-flex items-center justify-center p-2 rounded-md text-dark-blue hover:text-gray-900 hover:bg-gray-100">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="https://tradefxservices.com" className="text-dark-blue block px-3 py-2 rounded-md text-base font-medium">
              Home
            </a>
            <Link href="/raise-ticket" className="text-dark-blue block px-3 py-2 rounded-md text-base font-medium">
              Raise a Support Request
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;