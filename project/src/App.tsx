import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { SettingsProvider } from '@/context/SettingsContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { LoginForm } from '@/components/auth/LoginForm';
import { SignupForm } from '@/components/auth/SignupForm';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';
import { LandingPage } from '@/components/landing/Landing';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { AIAssistant } from '@/components/assistant/AIAssistant';
import { PredictiveAnalytics } from '@/components/analytics/PredictiveAnalytics';
import { ComplaintAnalyzer } from '@/components/complaints/ComplaintAnalyzer';
import { Recommendations } from '@/components/recommendations/Recommendations';
import { Reports } from '@/components/reports/Reports';
import { Settings } from '@/components/settings/Settings';
import { About } from '@/components/About';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SettingsProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/signup" element={<SignupForm />} />
              <Route path="/forgot-password" element={<ForgotPasswordForm />} />

              {/* Protected Routes */}
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/assistant" element={<AIAssistant />} />
                <Route path="/analytics" element={<PredictiveAnalytics />} />
                <Route path="/complaints" element={<ComplaintAnalyzer />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/about" element={<About />} />
              </Route>

              {/* Redirects */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </SettingsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
