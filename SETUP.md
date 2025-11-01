# Finwis - Quick Setup Guide

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `env.example` to `.env.local` and fill in your API keys:

```bash
# On Windows PowerShell
Copy-Item env.example .env.local

# On Mac/Linux
cp env.example .env.local
```

Required environment variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon key
- `OPENAI_API_KEY` - OpenAI API key (required for AI features)
- `GOOGLE_AI_API_KEY` - Google Gemini API key (optional, fallback)
- `ANTHROPIC_API_KEY` - Anthropic Claude API key (optional, fallback)

### 3. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
finwin/
├── app/
│   ├── (dashboard)/          # Dashboard routes (protected)
│   │   ├── dashboard/        # Main dashboard page
│   │   ├── transactions/     # Transaction management
│   │   ├── budgets/          # Budget tracking
│   │   ├── goals/            # Savings goals
│   │   ├── reports/          # Reports & analytics
│   │   ├── assistant/        # AI chat assistant
│   │   └── settings/         # User settings
│   ├── api/ai/               # AI API endpoints
│   ├── auth/                 # Authentication pages
│   └── layout.tsx            # Root layout
├── components/
│   ├── layout/               # Sidebar, Navbar
│   └── ui/                   # Reusable UI components
├── lib/
│   ├── supabase/            # Supabase clients
│   └── ai/                   # AI client with fallback
└── store/                    # Zustand state management
```

## ✨ Features Implemented

✅ **Layout & Navigation**
- Responsive sidebar with mobile menu
- Top navigation bar with dark mode toggle
- User dropdown menu

✅ **Pages Created**
- Dashboard (placeholder)
- Transactions (placeholder)
- Budgets (placeholder)
- Goals (placeholder)
- Reports (placeholder)
- AI Assistant (placeholder)
- Settings (placeholder)
- Login & Signup pages

✅ **State Management**
- Zustand stores for theme and finance data
- Type-safe TypeScript throughout

✅ **AI Integration Setup**
- API routes for categorization, assistant, summary, and predictions
- Fallback logic (OpenAI → Gemini → Claude)
- Client utilities ready for implementation

✅ **Styling**
- Tailwind CSS with custom theme
- Dark mode support
- Framer Motion ready (imported but simplified sidebar)

## 🔜 Next Steps

1. **Supabase Setup**
   - Create tables: `transactions`, `budgets`, `goals`
   - Set up Row Level Security (RLS)
   - Configure authentication providers (Google, GitHub)

2. **Implement Features**
   - Connect Supabase to fetch real data
   - Implement AI categorization logic
   - Build transaction CRUD operations
   - Add charts with Recharts
   - Implement PDF/Excel export

3. **Authentication**
   - Connect Supabase auth to login/signup pages
   - Add protected route middleware
   - Implement OAuth flows

4. **AI Features**
   - Complete AI client implementations
   - Add streaming for chat assistant
   - Implement smart categorization

## 📝 Notes

- All pages have placeholder content ready for your implementation
- The layout is fully responsive with mobile support
- Dark mode is implemented and working
- Type definitions are in place for database types
- AI fallback system is structured but needs API implementations

## 🐛 Troubleshooting

If you encounter issues:
1. Make sure all dependencies are installed: `npm install`
2. Check your `.env.local` file has all required keys
3. Verify Next.js 15 and React 19 compatibility
4. Check browser console for errors

Happy coding! 🎉
