import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Search,
  Moon,
  Sun,
  User,
  LogOut,
  Settings,
  HelpCircle,
  Menu,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/utils/helpers';

interface NavbarProps {
  onMenuClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifications = [
    { id: 1, title: 'High pollution alert', message: 'AQI exceeded 150 in Industrial Zone', time: '5m ago', type: 'alert', unread: true },
    { id: 2, title: 'Traffic congestion warning', message: 'Main Street experiencing delays', time: '15m ago', type: 'warning', unread: true },
    { id: 3, title: 'New recommendation available', message: 'AI has generated 3 new suggestions', time: '1h ago', type: 'info', unread: false },
    { id: 4, title: 'Report ready', message: 'Weekly analytics report generated', time: '2h ago', type: 'success', unread: false },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400';
      case 'warning':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400';
      case 'success':
        return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400';
      default:
        return 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400';
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 md:left-auto z-30 h-16 md:h-20 bg-white/80 dark:bg-secondary-950/80 backdrop-blur-xl border-b border-secondary-200/50 dark:border-secondary-800/50">
      <div className="flex items-center justify-between h-full px-4 md:px-6 lg:px-8">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-secondary-100/80 dark:hover:bg-secondary-800/80 text-secondary-600 dark:text-secondary-400 md:hidden transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search */}
          <div className="hidden md:flex relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400 pointer-events-none group-focus-within:text-primary-500 transition-colors" />
            <input
              type="search"
              placeholder="Search insights, reports, metrics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                'w-64 lg:w-80 pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all duration-200',
                'bg-secondary-100/50 dark:bg-secondary-800/50 border border-transparent',
                'text-secondary-900 dark:text-white placeholder:text-secondary-400',
                'hover:bg-secondary-100 dark:hover:bg-secondary-800',
                'focus:bg-white dark:focus:bg-secondary-900 focus:border-primary-300 dark:focus:border-primary-600',
                'focus:outline-none focus:ring-2 focus:ring-primary-500/20'
              )}
              aria-label="Search"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary-200 dark:bg-secondary-700 text-[10px] text-secondary-500 font-medium">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-1 md:gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl hover:bg-secondary-100/80 dark:hover:bg-secondary-800/80 text-secondary-600 dark:text-secondary-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.div>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={cn(
                'relative p-2.5 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500',
                showNotifications
                  ? 'bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-200'
                  : 'hover:bg-secondary-100/80 dark:hover:bg-secondary-800/80 text-secondary-600 dark:text-secondary-400'
              )}
              aria-label="Notifications"
              aria-expanded={showNotifications}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-secondary-950" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-secondary-800 rounded-2xl shadow-premium-lg border border-secondary-200/50 dark:border-secondary-700/50 overflow-hidden z-50"
                >
                  <div className="px-5 py-4 border-b border-secondary-200/50 dark:border-secondary-700/50 flex items-center justify-between">
                    <h3 className="font-semibold text-secondary-900 dark:text-white">Notifications</h3>
                    <button className="text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium">
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={cn(
                          'px-5 py-3.5 hover:bg-secondary-50 dark:hover:bg-secondary-700/50 cursor-pointer transition-colors border-l-2',
                          notif.unread
                            ? 'bg-primary-50/30 dark:bg-primary-900/10 border-l-primary-500'
                            : 'border-l-transparent'
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <div className={cn('p-2 rounded-lg mt-0.5', getNotificationIcon(notif.type))}>
                            <Bell className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm text-secondary-900 dark:text-white truncate">
                              {notif.title}
                            </p>
                            <p className="text-sm text-secondary-500 dark:text-secondary-400 mt-0.5 line-clamp-2">
                              {notif.message}
                            </p>
                            <span className="text-xs text-secondary-400 mt-1 block">{notif.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-5 py-3 border-t border-secondary-200/50 dark:border-secondary-700/50 bg-secondary-50/50 dark:bg-secondary-900/50">
                    <button className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium">
                      View all notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className={cn(
                'flex items-center gap-2 p-1.5 pr-3 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-primary-500',
                showUserMenu
                  ? 'bg-secondary-100 dark:bg-secondary-800'
                  : 'hover:bg-secondary-100/80 dark:hover:bg-secondary-800/80'
              )}
              aria-label="User menu"
              aria-expanded={showUserMenu}
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-sm font-medium text-secondary-900 dark:text-white leading-tight">
                  {user?.name || 'Guest'}
                </p>
                <p className="text-xs text-secondary-500 dark:text-secondary-400 leading-tight">
                  {user?.email || 'View profile'}
                </p>
              </div>
            </button>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-64 bg-white dark:bg-secondary-800 rounded-2xl shadow-premium-lg border border-secondary-200/50 dark:border-secondary-700/50 overflow-hidden z-50"
                >
                  <div className="px-5 py-4 border-b border-secondary-200/50 dark:border-secondary-700/50">
                    <p className="font-semibold text-secondary-900 dark:text-white">{user?.name || 'Guest User'}</p>
                    <p className="text-sm text-secondary-500 dark:text-secondary-400">{user?.email || 'Sign in for full access'}</p>
                  </div>
                  <div className="py-2">
                    <button
                      onClick={() => {
                        navigate('/settings');
                        setShowUserMenu(false);
                      }}
                      className="flex items-center gap-3 w-full px-5 py-2.5 text-sm text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100/50 dark:hover:bg-secondary-700/50 transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                    <button
                      className="flex items-center gap-3 w-full px-5 py-2.5 text-sm text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100/50 dark:hover:bg-secondary-700/50 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                      Help & Support
                    </button>
                    <div className="my-1 border-t border-secondary-200/50 dark:border-secondary-700/50" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-5 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50/50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};
