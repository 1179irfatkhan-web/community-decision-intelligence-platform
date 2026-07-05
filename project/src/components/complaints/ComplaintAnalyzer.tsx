import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  AlertCircle,
  Building2,
  Clock,
  Zap,
  Users,
  X,
  CheckCircle,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Textarea } from '@/components/ui/Input';
import { useSettings } from '@/context/SettingsContext';
import { analyzeComplaint, getSampleResponse } from '@/services/geminiService';
import type { AIAnalysis } from '@/types';
import { cn } from '@/utils/helpers';

interface ComplaintResult {
  analysis: AIAnalysis & {
    category?: string;
    responsibleDepartment?: string;
    estimatedTimeline?: string;
    riskLevel?: number;
    affectedArea?: string;
    affectedPopulation?: number;
  };
  imageUrl?: string;
  complaint: string;
}

export const ComplaintAnalyzer: React.FC = () => {
  const [complaint, setComplaint] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ComplaintResult | null>(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { geminiApiKey } = useSettings();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          const reader = new FileReader();
          reader.onload = () => {
            setImage(reader.result as string);
          };
          reader.readAsDataURL(file);
        }
        break;
      }
    }
  };

  const handleAnalyze = async () => {
    if (!complaint.trim() && !image) {
      setError('Please enter a complaint or upload an image');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      let analysisResult: ComplaintResult['analysis'];

      if (geminiApiKey) {
        analysisResult = await analyzeComplaint(geminiApiKey, complaint, image || undefined);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        analysisResult = {
          ...getSampleResponse('complaint'),
          category: 'Road Infrastructure',
          responsibleDepartment: 'Public Works Department',
          estimatedTimeline: '3-5 business days',
          riskLevel: 45,
          affectedArea: '50 square meters',
          affectedPopulation: 200,
        };
      }

      setResult({
        analysis: analysisResult,
        imageUrl: image || undefined,
        complaint,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze complaint');
    } finally {
      setIsLoading(false);
    }
  };

  const clearImage = () => {
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getPriorityVariant = (priority: string): 'error' | 'warning' | 'success' | 'info' => {
    switch (priority) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      default:
        return 'success';
    }
  };

  const getRiskColor = (risk?: number) => {
    if (!risk) return 'text-secondary-500';
    if (risk >= 70) return 'text-red-500';
    if (risk >= 40) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          Citizen Complaint Analyzer
        </h1>
        <p className="text-secondary-500 dark:text-secondary-400 mt-1">
          AI-powered analysis of citizen complaints with actionable recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Submit a Complaint</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Upload Image Evidence (Optional)
                </label>

                {image ? (
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-secondary-100 dark:bg-secondary-700">
                    <img
                      src={image}
                      alt="Complaint evidence"
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={clearImage}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files[0];
                      if (file && file.type.startsWith('image/')) {
                        const reader = new FileReader();
                        reader.onload = () => setImage(reader.result as string);
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="border-2 border-dashed border-secondary-300 dark:border-secondary-600 rounded-xl p-8 text-center cursor-pointer hover:border-primary-500 dark:hover:border-primary-500 transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-10 h-10 text-secondary-400 mx-auto mb-3" />
                    <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-1">
                      Drag and drop an image, or click to browse
                    </p>
                    <p className="text-xs text-secondary-500">
                      Supports PNG, JPG, WEBP up to 5MB
                    </p>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* Complaint Text */}
              <Textarea
                label="Describe the Issue"
                placeholder="Please describe the complaint in detail. Include location, severity, and any other relevant information..."
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
                onPaste={handlePaste}
                rows={5}
              />

              {error && (
                <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}

              <Button
                onClick={handleAnalyze}
                isLoading={isLoading}
                disabled={!complaint.trim() && !image}
                className="w-full"
              >
                <Zap className="w-4 h-4 mr-2" />
                Analyze Complaint
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card padding="lg">
          <CardHeader>
            <CardTitle>AI Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
                    <AlertCircle className="w-8 h-8 text-secondary-400" />
                  </div>
                  <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
                    No Analysis Yet
                  </h3>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400 max-w-xs">
                    Submit a complaint above and our AI will analyze it to provide insights and recommendations.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Category & Priority */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {result.analysis.category && (
                      <Badge variant="primary" size="lg">
                        {result.analysis.category}
                      </Badge>
                    )}
                    <Badge variant={getPriorityVariant(result.analysis.priority)} size="lg">
                      {result.analysis.priority.toUpperCase()} PRIORITY
                    </Badge>
                  </div>

                  {/* Summary */}
                  <div className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
                    <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">
                      Summary
                    </h4>
                    <p className="text-sm text-secondary-700 dark:text-secondary-300">
                      {result.analysis.summary}
                    </p>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    {result.analysis.responsibleDepartment && (
                      <div className="p-3 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
                        <div className="flex items-center gap-2 mb-1">
                          <Building2 className="w-4 h-4 text-primary-500" />
                          <span className="text-xs text-secondary-500 dark:text-secondary-400">Department</span>
                        </div>
                        <p className="text-sm font-medium text-secondary-900 dark:text-white">
                          {result.analysis.responsibleDepartment}
                        </p>
                      </div>
                    )}

                    {result.analysis.estimatedTimeline && (
                      <div className="p-3 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4 text-yellow-500" />
                          <span className="text-xs text-secondary-500 dark:text-secondary-400">Est. Timeline</span>
                        </div>
                        <p className="text-sm font-medium text-secondary-900 dark:text-white">
                          {result.analysis.estimatedTimeline}
                        </p>
                      </div>
                    )}

                    {result.analysis.riskLevel !== undefined && (
                      <div className="p-3 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
                        <div className="flex items-center gap-2 mb-1">
                          <AlertCircle className="w-4 h-4 text-red-500" />
                          <span className="text-xs text-secondary-500 dark:text-secondary-400">Risk Level</span>
                        </div>
                        <p className={cn('text-sm font-bold', getRiskColor(result.analysis.riskLevel))}>
                          {result.analysis.riskLevel}/100
                        </p>
                      </div>
                    )}

                    {result.analysis.affectedPopulation !== undefined && (
                      <div className="p-3 rounded-xl bg-secondary-50 dark:bg-secondary-700/50">
                        <div className="flex items-center gap-2 mb-1">
                          <Users className="w-4 h-4 text-green-500" />
                          <span className="text-xs text-secondary-500 dark:text-secondary-400">Affected Pop.</span>
                        </div>
                        <p className="text-sm font-medium text-secondary-900 dark:text-white">
                          ~{result.analysis.affectedPopulation} people
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Suggested Action */}
                  {result.analysis.recommendations.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">
                        Suggested Actions
                      </h4>
                      <ul className="space-y-2">
                        {result.analysis.recommendations.map((action, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-secondary-700 dark:text-secondary-300">
                              {action}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Confidence */}
                  <div className="pt-3 border-t border-secondary-200 dark:border-secondary-600">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-secondary-500 dark:text-secondary-400">Analysis Confidence</span>
                      <span className="font-medium text-secondary-900 dark:text-white">
                        {Math.round((result.analysis.confidence || 0.85) * 100)}%
                      </span>
                    </div>
                    <div className="mt-2 w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                        style={{ width: `${Math.round((result.analysis.confidence || 0.85) * 100)}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};
