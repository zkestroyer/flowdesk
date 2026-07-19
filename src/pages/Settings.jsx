import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Settings() {
  const [name, setName] = useState('Aryan');
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div className="mb-8">
        <h2 className="text-5xl font-bold tracking-tighter mb-2">Settings</h2>
        <p className="text-neutral-400 font-medium text-lg">Manage your account and preferences.</p>
      </div>
      
      <div className="bento-cell p-10 space-y-12">
        <section>
          <h3 className="text-2xl font-bold tracking-tight mb-6">Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold text-neutral-500 mb-2 uppercase tracking-wide">Display Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field border border-black/5 dark:border-white/5"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-neutral-500 mb-2 uppercase tracking-wide">Email Address</label>
              <input 
                type="email" 
                value="aryan@example.com"
                disabled
                className="input-field border border-black/5 dark:border-white/5 opacity-50 cursor-not-allowed"
              />
            </div>
          </div>
        </section>

        <div className="h-px bg-black/5 dark:bg-white/5 w-full"></div>

        <section>
          <h3 className="text-2xl font-bold tracking-tight mb-6">Preferences</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-bento-sm hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
              <div>
                <p className="font-bold text-lg">Email Notifications</p>
                <p className="text-neutral-500 font-medium">Receive a daily digest of your tasks.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-14 h-8 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 rounded-bento-sm hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
              <div>
                <p className="font-bold text-lg">Desktop Notifications</p>
                <p className="text-neutral-500 font-medium">Get notified when a deadline approaches.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-14 h-8 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </section>

        <div className="pt-6">
          <button className="btn-primary w-full md:w-auto text-lg py-4 px-8">Save Changes</button>
        </div>
      </div>
    </motion.div>
  );
}
