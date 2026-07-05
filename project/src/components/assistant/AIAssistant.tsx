import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Brain,
  Sparkles,
  Bot,
  User,
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  BarChart3,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useSettings } from '@/context/SettingsContext';
import { generateAIResponse, getSampleResponse } from '@/services/geminiService';
import type { ChatMessage, AIAnalysis } from '@/types';
import { cn, generateId, getRelativeTime } from '@/utils/helpers';

const suggestedQueries = [
  { icon: TrendingUp, text: 'Which area needs immediate attention?', color: 'text-primary-500' },
  { icon: BarChart3, text: 'Predict tomorrow\'s traffic conditions', color: 'text-accent-500' },
  { icon: AlertTriangle, text: 'Generate emergency recommendations', color: 'text-red-500' },
  { icon: Lightbulb, text: 'How can pollution be reduced?', color: 'text-yellow-500' },
];

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { geminiApiKey } = useSettings();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const query = text || input.trim();
    if (!query || isLoading) return;

    setError('');
    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: query,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      let analysis: AIAnalysis;

      if (geminiApiKey) {
        analysis = await generateAIResponse(geminiApiKey, query);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        analysis = getSampleResponse(query);
      }

      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: '',
        timestamp: new Date().toISOString(),
        analysis,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate response');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-[calc(100vh-8rem)]"
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
              AI Decision Assistant
            </h1>
            <p className="text-secondary-500 dark:text-secondary-400 text-sm">
              Powered by Google Gemini
            </p>
          </div>
        </div>
        {!geminiApiKey && (
          <p className="text-sm text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30 px-3 py-2 rounded-lg">
            Configure your Gemini API key in Settings for full AI capabilities, or use sample responses.
          </p>
        )}
      </div>

      {/* Messages Area */}
      <Card padding="none" className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-primary-500" />
              </div>
              <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-2">
                How can I help you today?
              </h2>
              <p className="text-secondary-500 dark:text-secondary-400 mb-6 max-w-md">
                Ask me about community metrics, predictions, or recommendations.
                I'll analyze the data and provide actionable insights.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md">
                {suggestedQueries.map((query, index) => {
                  const Icon = query.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleSend(query.text)}
                      className="flex items-center gap-3 p-3 rounded-xl bg-secondary-50 dark:bg-secondary-700/50 hover:bg-secondary-100 dark:hover:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 transition-colors text-left"
                    >
                      <Icon className={cn('w-5 h-5 flex-shrink-0', query.color)} />
                      <span className="text-sm text-secondary-700 dark:text-secondary-300">
                        {query.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'flex gap-3',
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <div
                      className={cn(
                        'max-w-[80%] rounded-2xl p-4',
                        message.role === 'user'
                          ? 'bg-primary-500 text-white'
                          : 'bg-secondary-100 dark:bg-secondary-700'
                      )}
                    >
                      {message.role === 'user' ? (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      ) : message.analysis ? (
                        <div className="space-y-4">
                          <div>
                            <Badge variant={getPriorityVariant(message.analysis.priority)} size="sm" className="mb-2">
                              {message.analysis.priority.toUpperCase()} PRIORITY
                            </Badge>
                            <p className="text-sm font-medium text-secondary-900 dark:text-white">
                              {message.analysis.summary}
                            </p>
                          </div>

                          {message.analysis.analysis && (
                            <div className="text-sm text-secondary-700 dark:text-secondary-300 whitespace-pre-wrap">
                              {message.analysis.analysis}
                            </div>
                          )}

                          {message.analysis.recommendations.length > 0 && (
                            <div>
                              <h4 className="text-sm font-semibold text-secondary-900 dark:text-white mb-2">
                                Recommendations
                              </h4>
                              <ul className="space-y-2">
                                {message.analysis.recommendations.map((rec, i) => (
                                  <li key={i} className="flex items-start gap-2 text-sm text-secondary-700 dark:text-secondary-300">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                                    {rec}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {message.analysis.actionPlan.length > 0 && (
                            <div>
                              <h4 className="text-sm font-semibold text-secondary-900 dark:text-white mb-2">
                                Action Plan
                              </h4>
                              <div className="space-y-2">
                                {message.analysis.actionPlan.map((action, i) => (
                                  <div key={i} className="flex items-center gap-2 text-sm text-secondary-700 dark:text-secondary-300">
                                    <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-xs font-medium text-primary-600 dark:text-primary-400">
                                      {i + 1}
                                    </span>
                                    {action}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="flex items-center gap-4 pt-2 border-t border-secondary-200 dark:border-secondary-600">
                            <div className="text-xs text-secondary-500">
                              Confidence: {Math.round(message.analysis.confidence * 100)}%
                            </div>
                            <div className="text-xs text-secondary-500">
                              {getRelativeTime(message.timestamp)}
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>

                    {message.role === 'user' && (
                      <div className="w-8 h-8 rounded-lg bg-secondary-200 dark:bg-secondary-600 flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-secondary-600 dark:text-secondary-400" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-secondary-100 dark:bg-secondary-700 rounded-2xl p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </motion.div>
              )}

              {error && (
                <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-secondary-200 dark:border-secondary-700 p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about community insights, predictions, or recommendations..."
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-xl border border-secondary-200 dark:border-secondary-600 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white placeholder:text-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50"
            />
            <Button onClick={() => handleSend()} disabled={isLoading || !input.trim()}>
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
