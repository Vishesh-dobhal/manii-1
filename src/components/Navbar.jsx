"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from 'next/link';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full",
        isScrolled ? "bg-white shadow-sm" : ""
      )}
      initial={{
        opacity: 1,
        y: 0
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <img
                src="/sent1.png"
                alt="Logo"
                className={cn("h-8 w-auto", isScrolled ? "" : "brightness-0 invert")}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu className={cn(isScrolled ? "" : "text-white")}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/">
                    <div
                      className={cn(
                        navigationMenuTriggerStyle(),
                        isScrolled
                          ? "text-gray-700 hover:text-gray-900"
                          : "text-gray-100 hover:text-white bg-transparent hover:bg-gray-800"
                      )}
                    >
                      Home
                    </div>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/about">
                    <div
                      className={cn(
                        navigationMenuTriggerStyle(),
                        isScrolled
                          ? "text-gray-700 hover:text-gray-900"
                          : "text-gray-100 hover:text-white bg-transparent hover:bg-gray-800"
                      )}
                    >
                      About Us
                    </div>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      isScrolled
                        ? "text-gray-700 hover:text-gray-900"
                        : "text-gray-100 hover:text-white bg-transparent hover:bg-gray-800"
                    )}
                  >
                    Community
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 w-[400px]">
                      <li>
                        <Link
                          href="/donations/top"
                          className="block p-3 space-y-1 rounded-md hover:bg-gray-100"
                        >
                          <div className="font-medium">Top Donation Posting</div>
                          <p className="text-sm text-gray-500">
                            See the most impactful donation currently featured
                          </p>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/donations/recent"
                          className="block p-3 space-y-1 rounded-md hover:bg-gray-100"
                        >
                          <div className="font-medium">Recent Donations</div>
                          <p className="text-sm text-gray-500">
                            Explore the latest community donation posts
                          </p>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/donations/how-to-give"
                          className="block p-3 space-y-1 rounded-md hover:bg-gray-100"
                        >
                          <div className="font-medium">How to Give</div>
                          <p className="text-sm text-gray-500">
                            Learn how you can make a difference today
                          </p>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/donations/success-stories"
                          className="block p-3 space-y-1 rounded-md hover:bg-gray-100"
                        >
                          <div className="font-medium">Success Stories</div>
                          <p className="text-sm text-gray-500">
                            Read about lives changed by your support
                          </p>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/donations/faq"
                          className="block p-3 space-y-1 rounded-md hover:bg-gray-100"
                        >
                          <div className="font-medium">Donation FAQ</div>
                          <p className="text-sm text-gray-500">
                            Frequently asked questions about donating
                          </p>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>


                <NavigationMenuItem>
                  <Link href="/blog">
                    <div
                      className={cn(
                        navigationMenuTriggerStyle(),
                        isScrolled
                          ? "text-gray-700 hover:text-gray-900"
                          : "text-gray-100 hover:text-white bg-transparent hover:bg-gray-800"
                      )}
                    >
                      News
                    </div>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
                <Link
                  href="/sign-up"
                  className="inline-flex items-center px-2 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all group"
                >
                  Join Our Team
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </NavigationMenu>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className={cn(
                "focus:outline-none",
                isScrolled ? "text-gray-700" : "text-white"
              )}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu - Reduced height and simplified */}
      <div
        className={cn(
          "md:hidden transition-all duration-300 overflow-hidden w-full",
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div
          className={cn(
            "px-3 pt-2 pb-3 space-y-1 shadow-sm overflow-y-auto max-h-80",
            isScrolled ? "bg-white" : "bg-black"
          )}
        >
          <Link
            href="/"
            className={cn(
              "block px-3 py-1.5 rounded-md text-sm",
              isScrolled
                ? "text-gray-700 hover:bg-gray-50"
                : "text-gray-200 hover:bg-gray-900"
            )}
            onClick={() => {
              setIsMenuOpen(false);
              window.scrollTo(0, 0);
            }}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={cn(
              "block px-3 py-1.5 rounded-md text-sm",
              isScrolled
                ? "text-gray-700 hover:bg-gray-50"
                : "text-gray-200 hover:bg-gray-900"
            )}
            onClick={() => {
              setIsMenuOpen(false);
              window.scrollTo(0, 0);
            }}
          >
            About Us
          </Link>

          {/* Simplified Customer Cases - no dropdown */}
          <Link
            href="/projects/firecat"
            className={cn(
              "block px-3 py-1.5 rounded-md text-sm",
              isScrolled
                ? "text-gray-700 hover:bg-gray-50"
                : "text-gray-200 hover:bg-gray-900"
            )}
            onClick={() => {
              setIsMenuOpen(false);
              window.scrollTo(0, 0);
            }}
          >
            Customer Cases
          </Link>

          <Link
            href="/blog"
            className={cn(
              "block px-3 py-1.5 rounded-md text-sm",
              isScrolled
                ? "text-gray-700 hover:bg-gray-50"
                : "text-gray-200 hover:bg-gray-900"
            )}
            onClick={() => {
              setIsMenuOpen(false);
              window.scrollTo(0, 0);
            }}
          >
            News
          </Link>

          <Link 
           href="/sign-up"
            className={cn(
              "block w-full text-left px-3 py-1.5 rounded-md text-sm",
              isScrolled
                ? "text-gray-700 bg-gray-200 hover:bg-gray-300"
                : "text-white bg-gray-700 hover:bg-gray-600"
            )}
          >
             Join Our Team
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;