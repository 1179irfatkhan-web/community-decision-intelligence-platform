import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, Brain, ArrowLeft, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/helpers';

export const SignupForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    const success = await signup(name, email, password);

    if (success) {
      navigate('/dashboard');
    } else {
      setError('Email already exists');
      setIsLoading(false);
    }
  };

  const passwordStrength = () => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const getStrengthColor = () => {
    const strength = passwordStrength();
    if (strength < 2) return 'bg-red-500';
    if (strength < 4) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const getStrengthText = () => {
    const strength = passwordStrength();
    if (strength < 2) return 'Weak';
    if (strength < 4) return 'Medium';
    return 'Strong';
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
            Create your account
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mb-8">
            Join the platform and start making smarter decisions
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
              <label htmlFor="name" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  placeholder="Create a password"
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
              {password && (
                <div className="mt-2">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="flex-1 h-1.5 rounded-full bg-secondary-200 dark:bg-secondary-700 overflow-hidden">
                      <div
                        className={cn('h-full rounded-full transition-all duration-300', getStrengthColor())}
                        style={{ width: `${(passwordStrength() / 5) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-secondary-500">{getStrengthText()}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={cn(
                    'w-full pl-12 pr-12 py-3 rounded-xl text-base transition-all duration-200',
                    'bg-secondary-50 dark:bg-secondary-800/50 border border-secondary-200 dark:border-secondary-700',
                    'text-secondary-900 dark:text-white placeholder:text-secondary-400',
                    'hover:border-secondary-300 dark:hover:border-secondary-600',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500',
                    confirmPassword && password === confirmPassword && 'border-emerald-300 dark:border-emerald-700'
                  )}
                  required
                />
                {confirmPassword && password === confirmPassword && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500">
                    <Check className="w-5 h-5" />
                  </div>
                )}
              </div>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full py-3">
              Create Account
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-secondary-400 dark:text-secondary-500">
              By signing up, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right side - Background */}
      <div className="hidden lg:block lg:w-1/2 relative bg-gradient-to-br from-accent-500 via-teal-600 to-primary-600 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl" />

        <div className="relative h-full flex flex-col items-center justify-center p-12 text-white">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center mb-8 shadow-2xl">
            <User className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-center">
            Join the
            <br />
            Revolution
          </h2>
          <p className="text-white/80 text-center max-w-md">
            Start transforming your community with AI-powered decision intelligence today.
          </p>

          <div className="mt-12 space-y-4 w-full max-w-sm">
            {[
              'Real-time community metrics',
              'AI-powered predictions',
              'Actionable recommendations',
              'Export & share reports'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/10 backdrop-blur border border-white/20">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
