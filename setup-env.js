#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

console.log("🔧 Setting up environment variables for GenAI PM Tool...\n");

const envPath = path.join(__dirname, ".env.local");
const envContent = `# OpenAI Configuration (Server-side only - secure)
OPENAI_API_KEY=your-openai-api-key-here

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Feature Flags
NEXT_PUBLIC_ENABLE_AI_FEATURES=true
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_DEBUG_MODE=true
`;

if (fs.existsSync(envPath)) {
  console.log("⚠️  .env.local already exists!");
  console.log("Please update it manually with the following variables:\n");
  console.log(envContent);
} else {
  fs.writeFileSync(envPath, envContent);
  console.log("✅ Created .env.local file!");
  console.log("📝 Please update it with your actual API keys:\n");
  console.log(
    "1. Get your OpenAI API key from: https://platform.openai.com/api-keys"
  );
  console.log(
    "2. Get your Supabase credentials from: https://supabase.com/dashboard"
  );
  console.log("3. Replace the placeholder values in .env.local\n");
}

console.log("🔑 Required Environment Variables:");
console.log(
  "- OPENAI_API_KEY: Your OpenAI API key (server-side only - secure)"
);
console.log("- NEXT_PUBLIC_SUPABASE_URL: Your Supabase project URL");
console.log("- NEXT_PUBLIC_SUPABASE_ANON_KEY: Your Supabase anonymous key\n");

console.log("🚀 After updating .env.local, run: npm run dev");
