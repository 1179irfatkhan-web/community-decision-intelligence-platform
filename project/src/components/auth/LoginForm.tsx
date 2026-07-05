import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Brain, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/helpers';

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const success = await login(email, password);

    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold text-secondary-900 dark:text-white">CDIP</span>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">Decision Intelligence</p>
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white mb-2 tracking-tight">
            Welcome back
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mb-8">
            Enter your credentials to access your dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200/50 dark:border-red-800/30 text-red-600 dark:text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={cn(
                    'w-full pl-12 pr-4 py-3 rounded-xl text-base transition-all duration-200',
                    'bg-secondary-50 dark:bg-secondary-800/50 border border-secondary-200 dark:border-secondary-700',
                    'text-secondary-900 dark:text-white placeholder:text-secondary-400',
                    'hover:border-secondary-300 dark:hover:border-secondary-600',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500'
                  )}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={cn(
                    'w-full pl-12 pr-12 py-3 rounded-xl text-base transition-all duration-200',
                    'bg-secondary-50 dark:bg-secondary-800/50 border border-secondary-200 dark:border-secondary-700',
                    'text-secondary-900 dark:text-white placeholder:text-secondary-400',
                    'hover:border-secondary-300 dark:hover:border-secondary-600',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500'
                  )}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-300 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-secondary-300 text-primary-500 focus:ring-primary-500/30"
                />
                <span className="text-sm text-secondary-600 dark:text-secondary-400 group-hover:text-secondary-700 dark:group-hover:text-secondary-300 transition-colors">
                  Remember me
                </span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full py-3">
              Sign in
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
              >
                Create one
              </Link>
            </p>
          </div>

          {/* Demo credentials */}
          <div className="mt-6 p-4 rounded-xl bg-secondary-100/50 dark:bg-secondary-800/50 border border-secondary-200/50 dark:border-secondary-700/30">
            <p className="text-xs text-center text-secondary-500 dark:text-secondary-400">
              <span className="font-medium">Demo:</span> demo@example.com / password
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right side - Background */}
      <div className="hidden lg:block lg:w-1/2 relative bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-400/20 rounded-full blur-3xl" />

        <div className="relative h-full flex flex-col items-center justify-center p-12 text-white">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center mb-8 shadow-2xl">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-center">
            AI-Powered
            <br />
            Decision Intelligence
          </h2>
          <p className="text-white/80 text-center max-w-md">
            Transform community data into actionable insights. Make smarter decisions that improve everyday life.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 w-full max-w-sm">
            {['98% Accuracy', '2M+ Decisions', '15+ Cities', '24/7 AI'].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-center">
                <p className="text-lg font-semibold">{stat.split(' ')[0]}</p>
                <p className="text-sm text-white/70">{stat.split(' ').slice(1).join(' ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
