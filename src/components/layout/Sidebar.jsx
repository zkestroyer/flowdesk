import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, BarChart2, Settings, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
    { name: 'Analytics', path: '/analytics', icon: BarChart2 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="w-24 lg:w-64 h-[calc(100vh-2rem)] my-4 ml-4 bg-bento-light dark:bg-bento-dark rounded-bento shadow-bento dark:shadow-bento-dark border border-black/5 dark:border-white/5 flex flex-col justify-between py-8 z-10 sticky top-4">
      <div>
        <div className="flex items-center justify-center lg:justify-start lg:px-8 mb-12">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <span className="hidden lg:block ml-3 text-2xl font-black tracking-tighter text-black dark:text-white">FlowDesk</span>
        </div>

        <nav className="flex flex-col space-y-2 px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-center lg:justify-start px-4 py-4 rounded-bento-sm transition-all duration-200 relative group ${
                  isActive 
                    ? 'text-primary' 
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div 
                      layoutId="sidebar-active"
                      className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-bento-sm"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <item.icon className="w-6 h-6 relative z-10" />
                  <span className="hidden lg:block ml-3 font-bold text-lg relative z-10">{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="px-4">
        <div className="p-4 rounded-bento-sm bg-neutral-100 dark:bg-neutral-900 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-orange-400 mb-3 border-2 border-white dark:border-neutral-800 shadow-md"></div>
          <p className="hidden lg:block text-sm font-bold text-black dark:text-white">Aryan</p>
          <p className="hidden lg:block text-xs font-semibold text-neutral-500">Pro Plan</p>
        </div>
      </div>
    </div>
  );
}
