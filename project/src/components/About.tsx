import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Target,
  Shield,
  Zap,
  BarChart3,
  Users,
  Globe,
  Award,
  Github,
  Twitter,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const About: React.FC = () => {
  const features = [
    {
      icon: BarChart3,
      title: 'Predictive Analytics',
      description: 'Leverage machine learning models to forecast traffic patterns, air quality, energy demand, and resource needs with high accuracy.',
    },
    {
      icon: Brain,
      title: 'Gemini AI Integration',
      description: 'Powered by Google Gemini for natural language understanding, intelligent analysis, and contextual recommendations.',
    },
    {
      icon: Shield,
      title: 'Citizen Safety',
      description: 'Real-time monitoring and emergency response coordination to ensure community well-being and rapid incident resolution.',
    },
    {
      icon: Users,
      title: 'Community Engagement',
      description: 'Collect and analyze citizen complaints, feedback, and suggestions to prioritize improvements that matter most.',
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      description: 'Streamline decision-making processes with AI-generated action plans and automated reporting.',
    },
    {
      icon: Target,
      title: 'Data-Driven Decisions',
      description: 'Transform raw community data into actionable insights with visualization and predictive modeling.',
    },
  ];

  const team = [
    { name: 'Community Analytics Team', role: 'Development & Research', icon: Brain },
    { name: 'AI Engineering Division', role: 'Machine Learning & Models', icon: Globe },
    { name: 'Google Gen AI Academy', role: 'Platform & Support', icon: Award },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-5xl mx-auto"
    >
      {/* Hero Section */}
      <div className="text-center py-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 mb-6"
        >
          <Brain className="w-10 h-10 text-white" />
        </motion.div>

        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
          Community Decision Intelligence Platform
        </h1>
        <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
          Empowering communities with AI-driven insights for smarter, data-informed decisions
          that improve everyday life.
        </p>
      </div>

      {/* Mission Statement */}
      <Card padding="lg" glass>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
            Our Mission
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed">
            We believe that every community deserves access to powerful decision-making tools.
            Our platform transforms complex data into clear, actionable insights, helping
            leaders, administrators, and citizens work together to build better, more resilient communities.
          </p>
        </div>
      </Card>

      {/* Features Grid */}
      <div>
        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6 text-center">
          Platform Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover padding="lg">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 w-fit mb-4">
                    <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* How It Works */}
      <Card padding="lg">
        <CardHeader>
          <CardTitle className="text-center">How It Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: 1, title: 'Collect Data', desc: 'Gather real-time data from community sensors, services, and citizen reports' },
              { step: 2, title: 'Analyze Patterns', desc: 'AI models identify trends, anomalies, and correlations in the data' },
              { step: 3, title: 'Generate Insights', desc: 'Receive predictions, recommendations, and priority alerts' },
              { step: 4, title: 'Take Action', desc: 'Implement data-driven decisions with measurable outcomes' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-bold text-white">{item.step}</span>
                </div>
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">
                  {item.title}
                </h4>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Team Section */}
      <div>
        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6 text-center">
          Built With Passion
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, index) => {
            const Icon = member.icon;
            return (
              <Card key={index} padding="md" className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                </div>
                <h4 className="font-semibold text-secondary-900 dark:text-white">
                  {member.name}
                </h4>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">
                  {member.role}
                </p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Hackathon Info */}
      <Card padding="lg" className="bg-gradient-to-br from-primary-500 to-accent-500 border-0">
        <div className="text-center text-white">
          <Award className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl font-bold mb-2">
            Google Gen AI Academy APAC Hackathon 2024
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-6">
            This project was built for the Google Gen AI Academy APAC Hackathon,
            showcasing the power of Gemini AI in solving real-world community challenges.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              className="bg-white text-primary-600 hover:bg-secondary-100"
              leftIcon={<Globe className="w-4 h-4" />}
            >
              View Project
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              leftIcon={<Github className="w-4 h-4" />}
            >
              Source Code
            </Button>
          </div>
        </div>
      </Card>

      {/* Contact */}
      <Card padding="lg">
        <div className="text-center">
          <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400 mb-6">
            Have questions or feedback? We would love to hear from you.
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="outline" size="sm">
              <Mail className="w-4 h-4 mr-2" />
              Email Us
            </Button>
            <Button variant="outline" size="sm">
              <Twitter className="w-4 h-4 mr-2" />
              Twitter
            </Button>
            <Button variant="outline" size="sm">
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </Button>
          </div>
        </div>
      </Card>

      {/* Footer */}
      <div className="text-center pt-8 pb-4 border-t border-secondary-200 dark:border-secondary-700">
        <p className="text-sm text-secondary-500 dark:text-secondary-400">
          Built with React, TypeScript, Tailwind CSS, and Google Gemini AI
        </p>
        <p className="text-xs text-secondary-400 mt-2">
          Version 1.0.0 | 2024
        </p>
      </div>
    </motion.div>
  );
};
