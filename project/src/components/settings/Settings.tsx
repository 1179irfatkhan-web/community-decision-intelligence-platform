import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon,
  Key,
  Moon,
  Sun,
  Monitor,
  Bell,
  Globe,
  User,
  Save,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useTheme } from '@/context/ThemeContext';
import { useSettings } from '@/context/SettingsContext';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/helpers';

export const Settings: React.FC = () => {
  const { theme, setTheme, isDark } = useTheme();
  const { geminiApiKey, setGeminiApiKey, settings, updateSettings } = useSettings();
  const { user } = useAuth();
  const [apiKey, setApiKey] = useState(geminiApiKey);
  const [showApiKey, setShowApiKey] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSaveApiKey = () => {
    try {
      setGeminiApiKey(apiKey);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch {
      setSaveStatus('error');
    }
  };

  const themeOptions = [
    { value: 'light', label: 'Light', icon: Sun, description: 'Always use light mode' },
    { value: 'dark', label: 'Dark', icon: Moon, description: 'Always use dark mode' },
    { value: 'system', label: 'System', icon: Monitor, description: 'Follow system preference' },
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'zh', name: 'Chinese' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-4xl"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          Settings
        </h1>
        <p className="text-secondary-500 dark:text-secondary-400 mt-1">
          Manage your account and application preferences
        </p>
      </div>

      {/* Profile Section */}
      <Card padding="lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
              <User className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Your account information</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                {user?.name || 'User'}
              </h3>
              <p className="text-secondary-500 dark:text-secondary-400">
                {user?.email || 'user@example.com'}
              </p>
              <p className="text-sm text-secondary-400 dark:text-secondary-500 mt-1">
                Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gemini API Key Section */}
      <Card padding="lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent-100 dark:bg-accent-900/30">
              <Key className="w-5 h-5 text-accent-600 dark:text-accent-400" />
            </div>
            <div>
              <CardTitle>Gemini API Key</CardTitle>
              <CardDescription>Configure your Google Gemini API key for AI features</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              label="API Key"
              type={showApiKey ? 'text' : 'password'}
              placeholder="Enter your Gemini API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="focus:outline-none"
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              helperText="Get your API key from Google AI Studio (aistudio.google.com)"
            />

            <div className="flex items-center gap-4">
              <Button onClick={handleSaveApiKey} leftIcon={<Save className="w-4 h-4" />}>
                Save API Key
              </Button>

              {saveStatus === 'success' && (
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">API key saved successfully</span>
                </div>
              )}

              {saveStatus === 'error' && (
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">Failed to save API key</span>
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Note:</strong> Your API key is stored locally in your browser. It is never sent to our servers.
                Without an API key, the AI features will use sample responses for demonstration purposes.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Theme Section */}
      <Card padding="lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
              {isDark ? <Moon className="w-5 h-5 text-primary-600 dark:text-primary-400" /> : <Sun className="w-5 h-5 text-primary-600 dark:text-primary-400" />}
            </div>
            <div>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Choose your preferred theme</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = theme === option.value;

              return (
                <button
                  key={option.value}
                  onClick={() => setTheme(option.value as 'light' | 'dark' | 'system')}
                  className={cn(
                    'p-4 rounded-xl border-2 transition-all text-left',
                    isSelected
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600'
                  )}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className={cn(
                      'w-5 h-5',
                      isSelected ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-400'
                    )} />
                    <span className={cn(
                      'font-medium',
                      isSelected ? 'text-primary-600 dark:text-primary-400' : 'text-secondary-900 dark:text-white'
                    )}>
                      {option.label}
                    </span>
                  </div>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Notifications Section */}
      <Card padding="lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900/30">
              <Bell className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Manage your notification preferences</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 rounded-xl bg-secondary-50 dark:bg-secondary-700/50 cursor-pointer">
              <div>
                <p className="font-medium text-secondary-900 dark:text-white">Enable Notifications</p>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">
                  Receive alerts about important updates
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => updateSettings({ notifications: e.target.checked })}
                className="w-5 h-5 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Language Section */}
      <Card padding="lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
              <Globe className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <CardTitle>Language</CardTitle>
              <CardDescription>Choose your preferred language</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => updateSettings({ language: lang.code })}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  settings.language === lang.code
                    ? 'bg-primary-500 text-white'
                    : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-200 dark:hover:bg-secondary-600'
                )}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* API Status */}
      <Card padding="lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-secondary-100 dark:bg-secondary-700">
              <SettingsIcon className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
            </div>
            <div>
              <CardTitle>System Status</CardTitle>
              <CardDescription>Current system configuration</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
              <div className="flex items-center justify-between">
                <span className="text-secondary-600 dark:text-secondary-400">Gemini API</span>
                <span className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  geminiApiKey ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                )}>
                  {geminiApiKey ? 'Connected' : 'Not Configured'}
                </span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
              <div className="flex items-center justify-between">
                <span className="text-secondary-600 dark:text-secondary-400">Current Theme</span>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 capitalize">
                  {theme}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
