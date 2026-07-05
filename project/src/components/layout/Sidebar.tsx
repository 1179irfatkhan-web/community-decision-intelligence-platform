import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  MessageSquare,
  BarChart3,
  AlertCircle,
  Lightbulb,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Brain,
  HelpCircle,
} from 'lucide-react';
import { cn } from '@/utils/helpers';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, description: 'Overview & metrics' },
  { path: '/assistant', label: 'AI Assistant', icon: MessageSquare, description: 'Chat with Gemini' },
  { path: '/analytics', label: 'Predictive Analytics', icon: BarChart3, description: 'AI forecasts' },
  { path: '/complaints', label: 'Complaint Analyzer', icon: AlertCircle, description: 'Image & text analysis' },
  { path: '/recommendations', label: 'Recommendations', icon: Lightbulb, description: 'AI suggestions' },
  { path: '/reports', label: 'Reports', icon: FileText, description: 'Export & print' },
  { path: '/settings', label: 'Settings', icon: Settings, description: 'Preferences' },
];

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const location = useLocation();

  const sidebarVariants = {
    expanded: { width: 280 },
    collapsed: { width: 76 },
  };

  return (
    <motion.aside
      initial={false}
      animate={isCollapsed ? 'collapsed' : 'expanded'}
      variants={sidebarVariants}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 top-0 bottom-0 z-40 bg-white/90 dark:bg-secondary-950/90 backdrop-blur-xl border-r border-secondary-200/50 dark:border-secondary-800/50 flex flex-col shadow-sm"
    >
      {/* Logo header */}
      <div className="flex items-center justify-between h-16 md:h-20 px-4 border-b border-secondary-200/50 dark:border-secondary-800/50">
        <NavLink to="/dashboard" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25"
          >
            <Brain className="w-5 h-5 text-white" />
          </motion.div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col"
            >
              <span className="font-bold text-secondary-900 dark:text-white tracking-tight">CDIP</span>
              <span className="text-[10px] text-secondary-500 dark:text-secondary-400 -mt-0.5">Decision Intelligence</span>
            </motion.div>
          )}
        </NavLink>
        <button
          onClick={onToggle}
          className={cn(
            'p-2 rounded-lg transition-colors',
            'text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200',
            'hover:bg-secondary-100 dark:hover:bg-secondary-800',
            isCollapsed && 'mx-auto'
          )}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto" role="navigation" aria-label="Main navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                'relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group',
                'text-secondary-600 dark:text-secondary-400',
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 font-medium'
                  : 'hover:bg-secondary-100/70 dark:hover:bg-secondary-800/70',
                isCollapsed && 'justify-center px-2'
              )}
              title={isCollapsed ? item.label : undefined}
              aria-current={isActive ? 'page' : undefined}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={cn(
                  'flex-shrink-0 p-2 rounded-lg transition-colors',
                  isActive
                    ? 'bg-primary-100 dark:bg-primary-800/30'
                    : 'bg-secondary-100 dark:bg-secondary-800 group-hover:bg-secondary-200/50 dark:group-hover:bg-secondary-700/50'
                )}
              >
                <Icon className="w-4 h-4" />
              </motion.div>
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex-1 min-w-0"
                >
                  <span className="text-sm font-medium block truncate">{item.label}</span>
                  <span className={cn(
                    'text-xs truncate block',
                    isActive ? 'text-primary-500 dark:text-primary-400' : 'text-secondary-400 dark:text-secondary-500'
                  )}>
                    {item.description}
                  </span>
                </motion.div>
              )}
              {!isCollapsed && isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute right-2 w-1.5 h-1.5 rounded-full bg-primary-500"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-secondary-200/50 dark:border-secondary-800/50">
        {!isCollapsed ? (
          <div className="px-3 py-3 rounded-xl bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 border border-primary-100 dark:border-primary-800/30">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-4 h-4 text-primary-500" />
              <span className="text-xs font-medium text-secondary-700 dark:text-secondary-300">Need help?</span>
            </div>
            <p className="text-[11px] text-secondary-500 dark:text-secondary-400 leading-relaxed">
              Powered by Google Gemini AI for intelligent community insights.
            </p>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary-500" />
            </div>
          </div>
        )}
      </div>
    </motion.aside>
  );
};
