# HR AI Dashboard - Astro Application

A secure Astro application for HR professionals featuring AI-powered content generation tools.

## Features

- **Secure API Integration**: Server-side Gemini API calls with protected environment variables
- **Interactive Charts**: Chart.js visualizations for HR data insights
- **AI Content Generation**: 7 different HR content generators including:
  - Job descriptions
  - Training plans
  - Interview questions
  - Performance reviews
  - Internal announcements
  - Onboarding checklists
  - Team building ideas

## Setup

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Configure environment variables:
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   Add your Gemini API key to the `.env` file:
   \`\`\`
   GEMINI_API_KEY=your_api_key_here
   \`\`\`

3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## Security Features

- Server-side API routes protect the Gemini API key
- Input validation and sanitization
- Rate limiting with exponential backoff
- CORS protection
- Character limits on user inputs

## Usage

- Click on any AI generator section
- Enter your requirements in the text area
- Use Ctrl+Enter (Cmd+Enter on Mac) for quick generation
- Copy generated content using the copy button
- Character counter helps stay within limits

## Deployment

Build for production:
\`\`\`bash
npm run build
\`\`\`

The application is configured for server-side rendering and can be deployed to any Node.js hosting platform.
