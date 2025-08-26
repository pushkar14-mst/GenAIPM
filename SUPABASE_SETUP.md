# Supabase Setup Guide

This guide will help you set up Supabase as your database for the GenAI PM Tool.

## 🚀 Quick Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - **Name**: `genai-pm-tool`
   - **Database Password**: Choose a strong password
   - **Region**: Choose closest to your users
6. Click "Create new project"

### 2. Get Your Credentials

1. Go to **Settings** → **API**
2. Copy your credentials:
   - **Project URL** (e.g., `https://your-project.supabase.co`)
   - **Anon Public Key** (starts with `eyJ...`)

### 3. Set Up Environment Variables

Create a `.env.local` file in your `client` directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# AI Service Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_ENABLE_AI_FEATURES=true
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_DEBUG_MODE=true
```

### 4. Set Up Database Schema

1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the entire content from `supabase-schema.sql`
3. Paste it into the SQL editor
4. Click "Run" to execute the schema

### 5. Verify Setup

1. Go to **Table Editor** in Supabase
2. You should see these tables:

   - `teams`
   - `users`
   - `team_members`
   - `projects`
   - `tickets`
   - `sprints`
   - `sprint_tickets`
   - `standups`
   - `standup_updates`
   - `retrospectives`
   - `action_items`

3. Check that sample data was inserted:
   - 3 teams (Engineering, Design, Product)
   - 5 users (John, Jane, Bob, Alice, Charlie)
   - 3 projects

## 🔧 Advanced Configuration

### Row Level Security (RLS)

The schema includes RLS policies that allow all operations. For production, you should:

1. **Enable Authentication**:

   ```sql
   -- Enable auth
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
   ```

2. **Create User-Specific Policies**:
   ```sql
   -- Example: Users can only see their team's data
   CREATE POLICY "Users can view their team data" ON tickets
   FOR SELECT USING (
     project_id IN (
       SELECT project_id FROM projects
       WHERE team_id IN (
         SELECT team_id FROM team_members
         WHERE user_id = auth.uid()
       )
     )
   );
   ```

### Real-time Subscriptions

The app uses Supabase's real-time features. To enable:

1. Go to **Database** → **Replication**
2. Enable real-time for all tables
3. Or enable specific tables:
   - `tickets`
   - `sprints`
   - `standups`

### Storage Setup (Optional)

If you want to add file uploads:

1. Go to **Storage** in Supabase
2. Create buckets:
   - `avatars` (for user profile pictures)
   - `attachments` (for ticket attachments)
3. Set up policies for access control

## 🧪 Testing the Integration

### 1. Start Your Development Servers

```bash
# Terminal 1 - Backend (AI Service)
cd server
python -m uvicorn app.main:app --reload --port 8000

# Terminal 2 - Frontend
cd client
npm run dev
```

### 2. Test Database Operations

1. **Create a Ticket**:

   - Go to `/backlog`
   - Click "AI Generate Tasks"
   - Describe what you need
   - Check Supabase dashboard to see the ticket

2. **View Real-time Updates**:

   - Open browser dev tools
   - Look for real-time subscription logs
   - Make changes in Supabase dashboard
   - See updates in the frontend

3. **Test AI Integration**:
   - Generate tasks using AI
   - Check that they're saved to Supabase
   - Verify the data structure

### 3. Verify Data Flow

1. **Frontend → Supabase**: Creating/updating tickets
2. **Supabase → Frontend**: Real-time updates
3. **Frontend → Python AI**: Task generation requests
4. **Python AI → Frontend**: Generated task data
5. **Frontend → Supabase**: Saving AI-generated tasks

## 🔒 Security Considerations

### 1. Environment Variables

- Never commit `.env.local` to version control
- Use different keys for development and production
- Rotate keys regularly

### 2. Database Security

- Enable RLS for all tables
- Create specific policies for your use case
- Use service roles only for server-side operations
- Validate all inputs

### 3. API Security

- Keep your Python AI service secure
- Use environment variables for API keys
- Implement rate limiting
- Add authentication if needed

## 🚀 Production Deployment

### 1. Supabase Production

1. Create a production project in Supabase
2. Set up proper RLS policies
3. Configure backups
4. Set up monitoring

### 2. Environment Variables

Update your production environment:

```env
# Production Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-prod-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-prod-anon-key

# Production AI Service
NEXT_PUBLIC_API_URL=https://your-ai-service.com
```

### 3. Deployment Platforms

**Vercel (Recommended)**:

1. Connect your GitHub repo
2. Set environment variables in Vercel dashboard
3. Deploy automatically

**Other Platforms**:

1. Build: `npm run build`
2. Start: `npm start`
3. Set environment variables
4. Configure reverse proxy if needed

## 🐛 Troubleshooting

### Common Issues

1. **"Invalid API key"**:

   - Check your Supabase URL and key
   - Ensure you're using the anon key, not the service key

2. **"Table doesn't exist"**:

   - Run the schema SQL again
   - Check table names match exactly

3. **"Real-time not working"**:

   - Enable real-time in Supabase dashboard
   - Check browser console for errors
   - Verify subscription setup

4. **"CORS errors"**:
   - Add your domain to Supabase CORS settings
   - Check API URL configuration

### Debug Mode

Enable debug mode to see detailed logs:

```env
NEXT_PUBLIC_DEBUG_MODE=true
```

Check browser console and network tab for:

- Supabase API calls
- Real-time subscription events
- Error messages

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Real-time Subscriptions](https://supabase.com/docs/guides/realtime)

## 🎯 Next Steps

1. **Authentication**: Add user authentication with Supabase Auth
2. **File Uploads**: Implement file attachments for tickets
3. **Advanced Queries**: Add complex filtering and search
4. **Analytics**: Create database views for analytics
5. **Backups**: Set up automated backups
6. **Monitoring**: Add performance monitoring

---

**Your GenAI PM Tool is now powered by Supabase! 🚀**
