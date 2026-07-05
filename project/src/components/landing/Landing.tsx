import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Brain,
  BarChart3,
  MessageSquare,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Globe,
  ArrowRight,
  Check,
  Sparkles,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

export const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const features = [
    {
      icon: BarChart3,
      title: 'AI Analytics',
      description: 'Real-time community metrics and intelligent data visualization powered by advanced machine learning algorithms.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MessageSquare,
      title: 'Gemini Assistant',
      description: 'Natural conversational AI that understands community context and delivers actionable insights instantly.',
      gradient: 'from-primary-500 to-primary-600',
    },
    {
      icon: TrendingUp,
      title: 'Predictive Forecasting',
      description: 'Forecast traffic, pollution, energy demand, and resource needs with precision accuracy.',
      gradient: 'from-accent-500 to-teal-500',
    },
    {
      icon: Users,
      title: 'Community Insights',
      description: 'Aggregate and analyze citizen feedback to identify priority areas for improvement.',
      gradient: 'from-orange-500 to-amber-500',
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      description: 'Streamline decision-making with AI-generated recommendations and automated action plans.',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Shield,
      title: 'Emergency Response',
      description: 'Predictive alerts and rapid response coordination for community safety incidents.',
      gradient: 'from-red-500 to-rose-500',
    },
  ];

  const stats = [
    { value: '98%', label: 'Prediction Accuracy', sublabel: 'across all models' },
    { value: '15+', label: 'Cities Deployed', sublabel: 'across APAC region' },
    { value: '2M+', label: 'Decisions Supported', sublabel: 'monthly average' },
    { value: '40%', label: 'Faster Response', sublabel: 'vs traditional methods' },
  ];

  const testimonials = [
    {
      quote: "CDIP transformed how we manage city resources. Response times improved by 45%.",
      author: "Director of Urban Planning",
      org: "Metro City Council"
    },
    {
      quote: "The AI predictions are incredibly accurate. We've prevented multiple emergencies.",
      author: "Emergency Services Chief",
      org: "Regional Safety Authority"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-secondary-50/50 to-white dark:from-secondary-950 dark:via-secondary-900/50 dark:to-secondary-950 overflow-x-hidden">
      {/* Skip link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-secondary-950/70 backdrop-blur-2xl border-b border-secondary-200/50 dark:border-secondary-800/50" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-3 group" aria-label="CDIP Home">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.05 }}
                className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25"
              >
                <Brain className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-bold text-secondary-900 dark:text-white tracking-tight">CDIP</span>
                <span className="text-[10px] md:text-xs text-secondary-500 dark:text-secondary-400 -mt-0.5 hidden sm:block">Decision Intelligence</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <a href="#features" className="px-4 py-2 text-sm font-medium text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors rounded-lg hover:bg-secondary-100/50 dark:hover:bg-secondary-800/50">
                Features
              </a>
              <a href="#stats" className="px-4 py-2 text-sm font-medium text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors rounded-lg hover:bg-secondary-100/50 dark:hover:bg-secondary-800/50">
                Impact
              </a>
              <a href="#testimonials" className="px-4 py-2 text-sm font-medium text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors rounded-lg hover:bg-secondary-100/50 dark:hover:bg-secondary-800/50">
                Testimonials
              </a>
              <div className="w-px h-6 bg-secondary-200 dark:bg-secondary-700 mx-2" />
              <Link to="/login">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>Get Started</Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden border-t border-secondary-200 dark:border-secondary-800 bg-white dark:bg-secondary-900"
          >
            <div className="px-4 py-4 space-y-2">
              <a href="#features" className="block px-4 py-3 rounded-lg text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800">Features</a>
              <a href="#stats" className="block px-4 py-3 rounded-lg text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800">Impact</a>
              <Link to="/login" className="block px-4 py-3 rounded-lg text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800">Sign In</Link>
              <Link to="/signup" className="block px-4 py-3 rounded-lg bg-primary-500 text-white text-center font-medium">Get Started</Link>
            </div>
          </motion.div>
        )}
      </nav>

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 -overflow-hidden" aria-labelledby="hero-heading">
          {/* Animated background */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              style={{ opacity: heroOpacity, scale: heroScale }}
              className="absolute inset-0"
            >
              <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-primary-400/20 to-accent-400/20 rounded-full blur-3xl opacity-60 dark:opacity-30 animate-float" />
              <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-400/15 to-cyan-400/15 rounded-full blur-3xl opacity-50 dark:opacity-25 animate-float" style={{ animationDelay: '2s' }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary-300/10 to-accent-300/10 rounded-full blur-3xl opacity-40 dark:opacity-20" />
            </motion.div>
          </div>

          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px] dark:bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)]" />

          <div className="relative max-w-7xl mx-auto">
            <div className="text-center max-w-4xl mx-auto">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/40 dark:to-accent-900/40 border border-primary-200/50 dark:border-primary-700/50 text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 shadow-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500" />
                </span>
                <Sparkles className="w-4 h-4" />
                Powered by Google Gemini AI
              </motion.div>

              {/* Headline */}
              <motion.h1
                id="hero-heading"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-secondary-900 dark:text-white mb-6 tracking-tight leading-[1.1]"
              >
                AI-Powered Decision
                <br />
                <span className="bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500 bg-clip-text text-transparent">
                  Intelligence
                </span>
                <br className="hidden sm:block" />
                <span className="text-secondary-900 dark:text-white">for Smarter Communities</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl text-secondary-600 dark:text-secondary-400 mb-10 max-w-2xl mx-auto leading-relaxed"
              >
                Transform community data into actionable insights. Leverage AI to predict outcomes,
                optimize resources, and make informed decisions that improve everyday life.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link to="/login">
                  <Button
                    size="lg"
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                    className="group min-w-[180px] shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-300"
                  >
                    <span>Start Exploring</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button
                    variant="outline"
                    size="lg"
                    className="min-w-[180px] hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-all duration-300"
                  >
                    View Dashboard
                  </Button>
                </Link>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-secondary-500 dark:text-secondary-400"
              >
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-accent-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-accent-500" />
                  <span>Free tier available</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-accent-500" />
                  <span>Setup in minutes</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Illustration */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-16 md:mt-20 relative max-w-6xl mx-auto perspective-1000"
            >
              <div className="relative rounded-2xl md:rounded-3xl bg-gradient-to-br from-secondary-200/80 via-secondary-100/80 to-secondary-200/80 dark:from-secondary-800/80 dark:via-secondary-900/80 dark:to-secondary-800/80 shadow-premium-lg p-2 md:p-3 border border-secondary-200/50 dark:border-secondary-700/50 transform hover:scale-[1.02] transition-transform duration-500">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-2 py-2 mb-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/80 hover:bg-red-400 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/80 hover:bg-yellow-400 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-green-400/80 hover:bg-green-400 transition-colors" />
                  </div>
                  <div className="flex-1 ml-4">
                    <div className="max-w-md mx-auto h-6 rounded-md bg-secondary-200/50 dark:bg-secondary-700/50 flex items-center justify-center px-4 text-xs text-secondary-400">
                      cdip.app/dashboard
                    </div>
                  </div>
                </div>

                {/* Dashboard preview */}
                <div className="bg-white dark:bg-secondary-900 rounded-xl md:rounded-2xl p-4 md:p-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-4 md:p-5 text-white shadow-lg shadow-primary-500/20"
                  >
                    <div className="text-2xl md:text-3xl font-bold mb-1">78%</div>
                    <div className="text-sm opacity-80">Community Health</div>
                    <div className="mt-2 h-1.5 bg-white/30 rounded-full overflow-hidden">
                      <div className="h-full w-[78%] bg-white rounded-full" />
                    </div>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gradient-to-br from-accent-500 to-teal-500 rounded-xl p-4 md:p-5 text-white shadow-lg shadow-accent-500/20"
                  >
                    <div className="text-2xl md:text-3xl font-bold mb-1">92%</div>
                    <div className="text-sm opacity-80">Accuracy</div>
                    <div className="mt-2 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-xs">+5% this week</span>
                    </div>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl p-4 md:p-5 text-white shadow-lg shadow-amber-500/20"
                  >
                    <div className="text-2xl md:text-3xl font-bold mb-1">3</div>
                    <div className="text-sm opacity-80">Active Alerts</div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      <span className="text-xs">High priority</span>
                    </div>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl p-4 md:p-5 text-white shadow-lg shadow-blue-500/20"
                  >
                    <div className="text-2xl md:text-3xl font-bold mb-1">8</div>
                    <div className="text-sm opacity-80">Recommendations</div>
                    <div className="mt-2 text-xs opacity-80">Ready to implement</div>
                  </motion.div>
                </div>

                {/* Mini chart preview */}
                <div className="mt-3 bg-white dark:bg-secondary-900 rounded-xl p-4 h-24 flex items-end justify-between gap-1">
                  {[40, 65, 55, 80, 45, 70, 60, 85, 75, 50, 90, 68].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.03 }}
                      className="flex-1 bg-gradient-to-t from-primary-500/80 to-accent-400/80 rounded-t-sm"
                    />
                  ))}
                </div>
              </div>

              {/* Floating notification cards */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -top-4 -right-4 md:right-8 bg-white dark:bg-secondary-800 rounded-xl shadow-premium-lg p-3 md:p-4 border border-secondary-200/50 dark:border-secondary-700/50 z-10 animate-float"
                style={{ animationDelay: '0s' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/40 dark:to-accent-800/40 flex items-center justify-center">
                    <Check className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-secondary-900 dark:text-white">Issue Resolved</div>
                    <div className="text-xs text-secondary-500">2 minutes ago</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -bottom-4 -left-4 md:left-8 bg-white dark:bg-secondary-800 rounded-xl shadow-premium-lg p-3 md:p-4 border border-secondary-200/50 dark:border-secondary-700/50 z-10 animate-float"
                style={{ animationDelay: '1.5s' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/40 dark:to-primary-800/40 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-secondary-900 dark:text-white">AI Analysis</div>
                    <div className="text-xs text-secondary-500">92% confidence</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section id="stats" className="py-16 md:py-24 bg-gradient-to-b from-secondary-50/50 to-white dark:from-secondary-900/50 dark:to-secondary-950" aria-labelledby="stats-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="text-center mb-12">
                <h2 id="stats-heading" className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-3">
                  Trusted by Communities Worldwide
                </h2>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={scaleIn}
                    className="text-center p-6 rounded-2xl bg-white/60 dark:bg-secondary-800/40 border border-secondary-200/50 dark:border-secondary-700/30 shadow-sm"
                  >
                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm font-medium text-secondary-900 dark:text-white mb-1">
                      {stat.label}
                    </div>
                    <div className="text-xs text-secondary-500 dark:text-secondary-400">
                      {stat.sublabel}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8" aria-labelledby="features-heading">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-4">
                Platform Capabilities
              </h2>
              <h3 id="features-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-900 dark:text-white mb-4">
                Intelligent Features for
                <br className="hidden md:block" />
                <span className="text-gradient">Modern Communities</span>
              </h3>
              <p className="max-w-2xl mx-auto text-secondary-600 dark:text-secondary-400 text-lg">
                Our platform combines advanced AI capabilities with intuitive interfaces to help
                community leaders make data-driven decisions.
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                    className="group p-6 md:p-8 rounded-2xl bg-white/70 dark:bg-secondary-800/50 border border-secondary-200/50 dark:border-secondary-700/30 shadow-premium hover:shadow-premium-lg transition-all duration-300 cursor-pointer"
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg opacity-90 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-secondary-50/50 dark:from-secondary-950 dark:to-secondary-900/50" aria-labelledby="testimonials-heading">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-bold text-secondary-900 dark:text-white mb-4">
                What Leaders Say
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 md:p-8 rounded-2xl bg-white/80 dark:bg-secondary-800/60 border border-secondary-200/50 dark:border-secondary-700/30 shadow-premium"
                >
                  <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <footer className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-bold">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-secondary-900 dark:text-white">{testimonial.author}</div>
                      <div className="text-sm text-secondary-500">{testimonial.org}</div>
                    </div>
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" aria-labelledby="cta-heading">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-400/20 rounded-full blur-3xl" />

          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 id="cta-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Transform
                < br />
                Your Community?
              </h2>
              <p className="text-white/80 mb-10 text-lg md:text-xl max-w-2xl mx-auto">
                Join cities worldwide in making smarter decisions with AI-powered insights.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/signup">
                  <Button
                    size="lg"
                    className="bg-white text-primary-600 hover:bg-secondary-50 shadow-xl min-w-[200px] group"
                    rightIcon={<ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />}
                  >
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-white/30 text-white hover:bg-white/10 min-w-[200px]"
                  >
                    Explore Demo
                  </Button>
                </Link>
              </div>
              <p className="mt-6 text-white/60 text-sm">
                No credit card required. Set up in under 5 minutes.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-secondary-900 text-secondary-300 border-t border-secondary-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">CDIP</span>
                <p className="text-sm text-secondary-400">Community Decision Intelligence</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-secondary-400">
              <Globe className="w-4 h-4" />
              <span>Google Gen AI Academy APAC Hackathon 2024</span>
            </div>
          </div>

          <div className="pt-8 border-t border-secondary-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-400">
            <p>Built with React, TypeScript, Tailwind CSS, and Google Gemini AI</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
