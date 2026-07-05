import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Brain, CheckCircle, Send } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/helpers';

export const ForgotPasswordForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { forgotPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await forgotPassword(email);

    if (result) {
      setSuccess(true);
    } else {
      setError('Email not found in our system');
    }

    setIsLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex">
        {/* Left side - Form */}
        <div className="flex-1 flex items-center justify-center p-6 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md text-center"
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
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <Brain className="w-6 h-6 text-white" />
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 flex items-center justify-center mx-auto mb-6 shadow-lg"
            >
              <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            </motion.div>

            <h1 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white mb-3 tracking-tight">
              Check Your Email
            </h1>
            <p className="text-secondary-500 dark:text-secondary-400 mb-6 max-w-sm mx-auto">
              We've sent password reset instructions to
            </p>
            <div className="inline-block px-4 py-2 rounded-xl bg-secondary-100/50 dark:bg-secondary-800/50 border border-secondary-200/50 dark:border-secondary-700/30">
              <p className="font-medium text-secondary-700 dark:text-secondary-300">{email}</p>
            </div>

            <div className="mt-8 space-y-3">
              <p className="text-sm text-secondary-500 dark:text-secondary-400">
                Didn't receive the email? Check your spam folder.
              </p>
              <Button
                variant="outline"
                onClick={() => setSuccess(false)}
                className="w-full"
              >
                Try another email
              </Button>
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to login
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right side - Background */}
        <div className="hidden lg:block lg:w-1/2 relative bg-gradient-to-br from-emerald-500 via-teal-600 to-primary-600 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl" />

          <div className="relative h-full flex flex-col items-center justify-center p-12 text-white">
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center mb-8 shadow-2xl">
              <Send className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-center">
              Secure
              <br />
              Password Reset
            </h2>
            <p className="text-white/80 text-center max-w-md">
              A secure link has been sent to your email. Click the link to reset your password.
            </p>
          </div>
        </div>
      </div>
    );
  }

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
            Forgot password?
          </h1>
          <p className="text-secondary-500 dark:text-secondary-400 mb-8">
            Enter your email and we'll send you reset instructions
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

            <Button type="submit" isLoading={isLoading} className="w-full py-3">
              Send Reset Instructions
            </Button>
          </form>

          <div className="mt-8 text-center">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to login
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Right side - Background */}
      <div className="hidden lg:block lg:w-1/2 relative bg-gradient-to-br from-primary-600 via-secondary-700 to-secondary-800 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl" />

        <div className="relative h-full flex flex-col items-center justify-center p-12 text-white">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center mb-8 shadow-2xl">
            <Mail className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-center">
            Secure
            <br />
            Account Recovery
          </h2>
          <p className="text-white/80 text-center max-w-md">
            Don't worry, it happens to the best of us. Enter your email and we'll help you get back in.
          </p>
        </div>
      </div>
    </div>
  );
};
