# GenAI PM Tool - Setup Guide

This guide will help you set up the GenAI PM Tool with OpenAI and Supabase integration.

## 🚀 Quick Setup

### 1. Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key
- Supabase account

### 2. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd GenAIPMTool/client

# Install dependencies
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the `client` directory:

```env
# OpenAI Configuration (Server-side only - secure)
OPENAI_API_KEY=your-openai-api-key-here

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Feature Flags
NEXT_PUBLIC_ENABLE_AI_FEATURES=true
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_DEBUG_MODE=true
```

### 4. Set Up Supabase

1. **Create Supabase Project**:

   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and anon key

2. **Set Up Database Schema**:

   - Go to **SQL Editor** in Supabase dashboard
   - Copy and run the content from `supabase-schema.sql`
   - Verify tables are created in **Table Editor**

3. **Enable Real-time**:
   - Go to **Database** → **Replication**
   - Enable real-time for: `tickets`, `sprints`, `standups`

### 5. Get OpenAI API Key

1. **Create OpenAI Account**:

   - Go to [platform.openai.com](https://platform.openai.com)
   - Sign up or log in
   - Go to **API Keys**
   - Create a new API key

2. **Add to Environment**:
   - Copy the API key to your `.env.local` file

### 6. Start Development

```bash
# Start the development server
npm run dev

# Open your browser
# Navigate to http://localhost:3000
```

## 🧪 Testing the Setup

### 1. Test AI Features

1. **Task Generation**:

   - Go to `/backlog`
   - Click "AI Generate Tasks"
   - Describe what you need (e.g., "We need user authentication with OAuth2")
   - Verify tasks are generated and saved to Supabase

2. **Smart Assignment**:

   - Click "Smart Assign" in the backlog
   - Check the AI recommendations

3. **Velocity Prediction**:
   - Go to `/dashboard`
   - Check the "Refresh Analytics" button
   - Verify AI predictions are displayed

### 2. Test Database Integration

1. **Real-time Updates**:

   - Open browser dev tools
   - Look for Supabase subscription logs
   - Make changes in Supabase dashboard
   - See updates in the frontend

2. **Data Persistence**:
   - Create tasks using AI
   - Check Supabase dashboard
   - Verify data is saved correctly

## 🔧 Architecture Overview

### **Frontend (Next.js)**

```
src/
├── app/                    # Next.js App Router pages
├── components/            # React components
├── hooks/                # Custom hooks
│   ├── useAI.ts         # OpenAI integration
│   └── useDatabase.ts   # Supabase integration
├── lib/                  # Services
│   ├── openai.ts        # OpenAI service
│   ├── supabase.ts      # Supabase client
│   └── database.ts      # Database operations
└── types/               # TypeScript types
```

### **Data Flow**

```
User Input → OpenAI API → Generated Data → Supabase → Real-time UI Updates
```

### **AI Features**

- **Task Generation**: Natural language → Detailed tasks
- **Smart Assignment**: AI recommends best assignees
- **Velocity Prediction**: AI predicts team performance
- **Standup Generation**: AI creates daily summaries
- **Retrospectives**: AI-powered sprint retrospectives
- **Sprint Planning**: AI-assisted planning
- **Backlog Queries**: Natural language search

## 🔒 Security Considerations

### **OpenAI API Key**

- ⚠️ **Important**: The API key is exposed in the browser
- For production, use Next.js API routes to hide the key
- Consider rate limiting and usage monitoring

### **Supabase Security**

- Enable Row Level Security (RLS)
- Create proper policies for your use case
- Use environment variables for all secrets

### **Production Recommendations**

1. **API Routes**: Move OpenAI calls to server-side
2. **Authentication**: Add user authentication
3. **Rate Limiting**: Implement API rate limiting
4. **Monitoring**: Add usage and error monitoring

## 🚀 Production Deployment

### **Vercel (Recommended)**

1. **Connect Repository**:

   ```bash
   # Push to GitHub
   git add .
   git commit -m "Initial setup"
   git push origin main
   ```

2. **Deploy to Vercel**:

   - Connect your GitHub repo to Vercel
   - Set environment variables in Vercel dashboard
   - Deploy automatically

3. **Environment Variables**:
   ```env
   NEXT_PUBLIC_OPENAI_API_KEY=your-prod-openai-key
   NEXT_PUBLIC_SUPABASE_URL=your-prod-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-prod-supabase-key
   ```

### **Other Platforms**

1. **Build the App**:

   ```bash
   npm run build
   npm start
   ```

2. **Set Environment Variables**:
   - Configure all required environment variables
   - Ensure Supabase and OpenAI are accessible

## 🐛 Troubleshooting

### **Common Issues**

1. **"OpenAI API key not found"**:

   - Check your `.env.local` file
   - Ensure the key starts with `sk-`
   - Restart the development server

2. **"Supabase connection failed"**:

   - Verify your Supabase URL and key
   - Check CORS settings in Supabase
   - Ensure tables exist

3. **"AI features not working"**:

   - Check browser console for errors
   - Verify OpenAI API key is valid
   - Check network tab for API calls

4. **"Real-time not working"**:
   - Enable real-time in Supabase dashboard
   - Check browser console for subscription errors
   - Verify RLS policies allow access

### **Debug Mode**

Enable debug mode for detailed logs:

```env
NEXT_PUBLIC_DEBUG_MODE=true
```

Check browser console for:

- OpenAI API calls and responses
- Supabase real-time events
- Error messages and stack traces

## 📚 API Reference

### **AI Service Functions**

```typescript
// Task Generation
const { generateTasks } = useTaskGeneration();
const result = await generateTasks("Implement user authentication", {}, 5);

// Standup Generation
const { generateStandup } = useStandupGeneration();
const result = await generateStandup(["John", "Jane"], "24h");

// Smart Assignment
const { assignTickets } = useSmartAssignment();
const result = await assignTickets(["ticket-1", "ticket-2"], teamMembers);

// Velocity Prediction
const { predictVelocity } = useVelocityPrediction();
const result = await predictVelocity("team-1", 5);
```

### **Database Operations**

```typescript
// Get tickets
const { data: tickets, loading, error } = useTickets();

// Create ticket
const { createTicket } = useCreateTicket();
const result = await createTicket(ticketData);

// Real-time updates
const tickets = useRealtimeTickets();
```

## 🎯 Next Steps

1. **Authentication**: Add user authentication with Supabase Auth
2. **File Uploads**: Implement file attachments for tickets
3. **Advanced AI**: Add more sophisticated AI features
4. **Analytics**: Create comprehensive analytics dashboard
5. **Mobile App**: Build mobile companion app
6. **Integrations**: Add GitHub, Slack, etc.

## 📞 Support

- **Documentation**: Check the README files
- **Issues**: Open GitHub issues for bugs
- **Discussions**: Use GitHub discussions for questions

---

**Your GenAI PM Tool is now ready! 🚀**

The application combines the power of OpenAI's AI with Supabase's real-time database to create a modern, intelligent project management platform.
