'use client';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Palette } from 'lucide-react';
import { useAuthStore } from '../../../store/authStore';

export default function SettingsPage() {
  const { user } = useAuthStore();

  const settingsOptions = [
    { name: 'Profile', icon: User, desc: 'Manage your public profile and avatar' },
    { name: 'Notifications', icon: Bell, desc: 'Configure broadcast and alert preferences' },
    { name: 'Security', icon: Shield, desc: 'Update your password and sign-in methods' },
    { name: 'Appearance', icon: Palette, desc: 'Switch between light and dark themes' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Settings</h1>
        <p className="text-gray-500 mt-2">Manage your account preferences and system configuration.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {settingsOptions.map((option, idx) => (
          <motion.div
            key={option.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 rounded-xl group-hover:bg-indigo-600 transition-colors">
                <option.icon className="w-6 h-6 text-indigo-600 group-hover:text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{option.name}</h3>
                <p className="text-sm text-gray-500">{option.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-indigo-600 rounded-3xl text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-xl font-bold">Logged in as</h2>
          <div className="mt-4 flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-2xl font-bold uppercase">
              {user?.name?.[0] || 'U'}
            </div>
            <div>
              <p className="text-2xl font-semibold">{user?.name || 'Piyush Thawale'}</p>
              <p className="opacity-80">{user?.email || 'piyushthawale19@gmail.com'}</p>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      </div>
    </motion.div>
  );
}
