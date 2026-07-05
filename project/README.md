# Community Decision Intelligence Platform (CDIP)

**AI-Powered Decision Intelligence for Smarter Communities**

A comprehensive web application that leverages Google Gemini AI to help communities analyze data, generate insights, predict outcomes, and make better decisions that improve everyday life.

## Project Overview

This platform transforms structured and unstructured community information into actionable insights. It provides real-time monitoring, predictive analytics, AI-powered recommendations, and intelligent automation for community stakeholders.

### Problem Statement

Communities face challenges in:
- Processing vast amounts of data from various sources
- Making data-driven decisions quickly
- Predicting future resource needs
- Engaging citizens effectively
- Coordinating emergency responses

**Our Solution**: An AI-powered platform that consolidates data, provides intelligent analysis, generates predictions, and offers actionable recommendations.

## Key Features

### Dashboard
- Real-time community health metrics
- Traffic, pollution, energy, and water monitoring
- Interactive charts and visualizations
- Recent activities timeline
- Emergency alerts system

### AI Decision Assistant
- ChatGPT-like conversational interface
- Powered by Google Gemini AI
- Context-aware analysis and recommendations
- Priority-based action plans
- Confidence scoring for predictions

### Predictive Analytics
- Traffic volume forecasting
- Air quality predictions
- Energy demand forecasting
- Water consumption predictions
- Hospital occupancy forecasts
- Trend analysis with confidence intervals

### Citizen Complaint Analyzer
- Image upload support for evidence
- AI-powered complaint categorization
- Priority assessment and risk analysis
- Department assignment recommendations
- Estimated resolution timelines

### Recommendations Engine
- AI-generated improvement suggestions
- Impact-based prioritization
- Effort estimation
- Category-based filtering
- Implementation guidance

### Reports
- Comprehensive community reports
- Print-friendly format
- PDF export capability
- Executive summaries
- Trend analysis

## Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Chart.js** - Data visualization
- **React Router** - Client-side routing
- **Lucide React** - Icon library

### AI Integration
- **Google Gemini API** - Natural language processing and analysis
- **Gemini 1.5 Flash** - Fast inference model

### State Management
- **React Context** - Global state management
- **LocalStorage** - Authentication persistence

### Deployment Ready
- Vercel
- Netlify
- Any static hosting platform

## Architecture

```
src/
├── components/
│   ├── layout/          # Dashboard layout, Sidebar, Navbar
│   ├── ui/              # Reusable UI components
│   ├── charts/          # Chart configurations
│   ├── cards/           # Metric and display cards
│   ├── auth/            # Authentication forms
│   ├── landing/         # Landing page
│   ├── dashboard/       # Dashboard components
│   ├── assistant/       # AI assistant
│   ├── analytics/       # Predictive analytics
│   ├── complaints/      # Complaint analyzer
│   ├── recommendations/ # Recommendations
│   ├── reports/         # Reports page
│   └── settings/        # Settings page
├── context/             # React Context providers
├── data/                # Mock data generators
├── services/            # API services (Gemini)
├── types/               # TypeScript types
├── utils/               # Helper functions
└── App.tsx              # Main application
```

## Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd community-decision-intelligence
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

4. Add your Gemini API key to `.env`:
```
VITE_GEMINI_API_KEY=your_api_key_here
```

5. Start development server:
```bash
npm run dev
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GEMINI_API_KEY` | Google Gemini API key for AI features | No (works with sample data) |

## Usage

### Authentication
- Local storage-based authentication
- No backend required for demo
- Create account or use demo credentials

### AI Features
- Configure your Gemini API key in Settings
- Without API key, uses sample responses
- Full AI capabilities with valid API key

### Dashboard Navigation
1. **Dashboard** - Overview of all metrics
2. **AI Assistant** - Ask questions about community data
3. **Analytics** - View predictions and trends
4. **Complaints** - Analyze citizen complaints
5. **Recommendations** - AI-generated suggestions
6. **Reports** - Generate and download reports
7. **Settings** - Configure app preferences

## API Integration

The platform integrates with Google Gemini AI for:
- Natural language understanding
- Contextual analysis
- Recommendation generation
- Complaint classification
- Prediction confidence scoring

### Gemini Integration

```typescript
// Services handles API calls automatically
import { generateAIResponse, analyzeComplaint } from '@/services/geminiService';

// AI Assistant query
const analysis = await generateAIResponse(apiKey, userQuery);

// Complaint analysis
const result = await analyzeComplaint(apiKey, complaintText, imageBase64);
```

## Deployment

### Vercel
```bash
npm run build
vercel deploy
```

### Netlify
```bash
npm run build
netlify deploy --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Future Scope

- [ ] Real backend integration with Supabase
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] IoT sensor integration
- [ ] Real-time data streaming
- [ ] Advanced ML models
- [ ] GIS mapping integration
- [ ] Social media integration
- [ ] Voice assistant support
- [ ] Enhanced security features

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

MIT License - See LICENSE file for details

## Acknowledgments

- **Google Gen AI Academy APAC** - Hackathon platform
- **Google Gemini AI** - AI capabilities
- **Open Source Community** - Libraries and tools

---

Built for Google Gen AI Academy APAC Hackathon 2024

**Team**: Community Analytics Division
