'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Users, Settings, Shield, Activity, Menu } from 'lucide-react';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { href: '/dashboard', icon: Users, label: 'General' },
    { href: '/dashboard/donation', icon: Shield, label: 'My Donation' },
    { href: '/dashboard/profile', icon: Activity, label: 'Profile' },
    { href: '/dashboard/project', icon: Activity, label: 'My Project' },
  ];

  return (
    <div className="flex min-h-[calc(100dvh-68px)] max-w-7xl mx-auto w-full">
      {/* Sidebar */}
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={`
          sticky top-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out h-[calc(100dvh-68px)]
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:block
        `}
        style={{ minHeight: '100%', maxHeight: '100vh' }}
      >
        <nav className="h-full overflow-y-auto p-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className="block">
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-md w-full text-left transition-colors
                    ${isActive ? 'bg-gray-100 text-black font-semibold' : 'hover:bg-gray-100 text-black'}
                  `}
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between bg-white border-b border-gray-200 p-4 sticky top-0 z-50">
          <div className="flex items-center">
            <span className="font-medium">Settings</span>
          </div>
          <button
            className="-mr-3"
            type="button"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle sidebar</span>
          </button>
        </div>
        <main className="flex-1 overflow-y-auto p-0 lg:p-4">{children}</main>
      </div>
    </div>
  );
}