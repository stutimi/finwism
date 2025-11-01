# Finwis 💰

An AI-powered personal finance platform built with Next.js 15, Supabase, and multiple AI providers (OpenAI, Google Gemini, Anthropic Claude).

## Features

- 🎯 **Dashboard** - Real-time financial overview with charts and health score
- 💳 **Transaction Management** - Track expenses with AI auto-categorization
- 📊 **Budget Tracking** - Plan and monitor budgets with AI suggestions
- 🎯 **Savings Goals** - Set and track financial goals
- 🤖 **AI Assistant** - Chat-based financial advice and insights
- 📈 **Reports & Analytics** - Export detailed reports (PDF/Excel)
- 🔐 **Secure Authentication** - Email, Google, and GitHub OAuth
- 🌙 **Dark Mode** - Beautiful UI with dark/light theme support

## Tech Stack

- **Frontend**: Next.js 15 + React 19 + TypeScript + Tailwind CSS + Framer Motion + Zustand
- **Backend**: Supabase (PostgreSQL + Auth + Edge Functions)
- **AI**: OpenAI GPT-4 + Google Gemini + Anthropic Claude (with fallback logic)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd finwis
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - Supabase project URL and keys
   - OpenAI API key
   - Google AI API key (optional)
   - Anthropic API key (optional)

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## Project Structure

```
finwis/
├── app/                    # Next.js app directory
│   ├── (dashboard)/       # Dashboard routes
│   │   ├── dashboard/
│   │   ├── transactions/
│   │   ├── budgets/
│   │   ├── goals/
│   │   ├── reports/
│   │   ├── assistant/
│   │   └── settings/
│   ├── auth/              # Authentication pages
│   ├── api/               # API routes
│   │   └── ai/            # AI endpoints
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── layout/           # Layout components (sidebar, navbar)
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and helpers
│   ├── supabase/        # Supabase clients
│   └── ai/              # AI client with fallback logic
├── store/               # Zustand state management
├── types/               # TypeScript type definitions
└── public/              # Static assets
```

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## AI Integration

The app uses a fallback system for AI features:
1. Try OpenAI GPT-4 first
2. Fallback to Google Gemini if OpenAI fails
3. Fallback to Anthropic Claude if both fail

This ensures reliability and cost-effectiveness.

## License

MIT
