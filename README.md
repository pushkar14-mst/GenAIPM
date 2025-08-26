# GenAI PM Tool - Frontend

A beautiful, modern Jira-inspired project management tool with AI-powered features.

## 🚀 Features

### ✨ Modern UI/UX

- **Beautiful Design**: Modern, clean interface with smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Dark/Light Mode**: Built-in theme support
- **Real-time Updates**: Live status indicators and notifications

### 🤖 AI-Powered Features

- **Smart Task Generation**: Generate tasks from natural language descriptions
- **Intelligent Sprint Planning**: AI-assisted sprint planning with velocity prediction
- **Automated Standups**: Generate standup summaries and track team progress
- **Smart Retrospectives**: AI-powered retrospective generation with action items
- **Backlog Grooming**: Conversational backlog queries and suggestions
- **Smart Assignment**: AI-recommended task assignments based on skills and availability

### 📊 Analytics & Insights

- **Real-time Metrics**: Team velocity, completion rates, and performance tracking
- **Predictive Analytics**: Velocity prediction and blocker identification
- **Visual Dashboards**: Beautiful charts and progress indicators
- **Team Insights**: Performance analytics and improvement recommendations

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui (customized)
- **Icons**: Lucide React
- **State Management**: React Hooks
- **API Integration**: Custom hooks with error handling

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd GenAIPMTool/client
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the client directory:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   NEXT_PUBLIC_ENABLE_AI_FEATURES=true
   NEXT_PUBLIC_ENABLE_ANALYTICS=true
   NEXT_PUBLIC_DEBUG_MODE=true
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔗 Backend Integration

This frontend is designed to work with the GenAI PM Tool backend. Make sure your backend server is running on `http://localhost:8000` (or update the `NEXT_PUBLIC_API_URL` environment variable).

### Backend Features Used:

- **Task Generation API**: `/api/tickets/generate`
- **Standup Generation**: `/api/standup/generate`
- **Backlog Queries**: `/api/backlog/query`
- **Sprint Planning**: `/api/sprint/plan`
- **Retrospectives**: `/api/retro/generate`
- **Velocity Prediction**: `/api/analytics/velocity-prediction`
- **Smart Assignment**: `/api/tickets/smart-assign`

## 🎯 Key Pages

### Dashboard (`/`)

- Overview of project metrics
- Recent activity feed
- Quick actions and shortcuts
- Real-time status indicators

### Backlog (`/backlog`)

- Kanban-style task board
- AI-powered task generation
- Smart task assignment
- Search and filtering

### Sprints (`/sprints`)

- Sprint planning and management
- Burndown charts
- Team capacity tracking
- AI-assisted planning

### Standups (`/standups`)

- Daily standup management
- AI-generated summaries
- Team progress tracking
- Meeting interface

### Retrospectives (`/retrospectives`)

- Sprint retrospectives
- AI-generated insights
- Action item tracking
- Team sentiment analysis

### Team (`/team`)

- Team member profiles
- Performance metrics
- Skill management
- Contact information

### Analytics (`/analytics`)

- Performance dashboards
- Velocity tracking
- Predictive analytics
- AI-powered insights

### Settings (`/settings`)

- User preferences
- Notification settings
- Security configuration
- Integration management

## 🔧 Development

### Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Dashboard
│   ├── backlog/           # Backlog management
│   ├── sprints/           # Sprint planning
│   ├── standups/          # Daily standups
│   ├── retrospectives/    # Sprint retrospectives
│   ├── team/              # Team management
│   ├── analytics/         # Analytics dashboard
│   └── settings/          # User settings
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   └── task-generation-modal.tsx
├── hooks/                # Custom React hooks
│   └── useApi.ts         # API integration hooks
├── lib/                  # Utility libraries
│   ├── api.ts            # API client
│   └── utils.ts          # Utility functions
└── types/                # TypeScript type definitions
    └── api.ts            # API types
```

### Adding New Features

1. **Create API types** in `src/types/api.ts`
2. **Add API methods** in `src/lib/api.ts`
3. **Create custom hooks** in `src/hooks/useApi.ts`
4. **Build UI components** in `src/components/`
5. **Create pages** in `src/app/`

### Styling Guidelines

- Use Tailwind CSS classes for styling
- Follow the shadcn/ui design system
- Maintain consistent spacing and typography
- Use semantic color variables
- Ensure responsive design

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

1. Build the project: `npm run build`
2. Start production server: `npm start`
3. Configure environment variables
4. Set up reverse proxy if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Check the documentation
- Open an issue on GitHub
- Contact the development team

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
