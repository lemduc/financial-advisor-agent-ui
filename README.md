# Financial Advisor Agent UI

A modern React + TypeScript frontend for the Financial Advisor Agent API. This application provides a clean, intuitive chat interface for interacting with the AI-powered financial advisor.

## Features

- **Real-time Chat Interface**: Send messages and receive AI-powered investment insights
- **Analysis Types**: Bull/bear cases, earnings analysis, risk assessments, stock comparisons
- **Citations**: View data sources and metrics backing each recommendation
- **Session Management**: Maintains conversation context across multiple messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Type-Safe**: Built with TypeScript for robust development experience

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API Client**: Native Fetch API

## Prerequisites

- Node.js 18+ and npm
- Financial Advisor Agent API running (default: `http://localhost:8000`)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API URL

Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Edit `.env` to point to your API instance:

```env
VITE_API_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### 5. Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── ChatInterface.tsx    # Main chat UI
│   └── Message.tsx          # Individual message display
├── services/           # API integration
│   └── api.ts              # API client functions
├── types/             # TypeScript type definitions
│   └── chat.ts            # Chat-related types
├── App.tsx            # Root component
├── main.tsx          # Application entry point
└── index.css         # Global styles (Tailwind)
```

## Usage Examples

### Example Queries

Try these prompts to explore the financial advisor's capabilities:

- **Bull/Bear Analysis**: "What's the bull case for AAPL?"
- **Earnings Review**: "Show me the earnings for MSFT"
- **Risk Assessment**: "What are the risks of investing in TSLA?"
- **Stock Comparison**: "Compare AAPL vs GOOGL"

### API Integration

The application uses a clean API service layer:

```typescript
import { sendMessage } from './services/api';

const response = await sendMessage(
  "What's the bull case for AAPL?",
  sessionId,
  userId
);
```

## Development

### Code Quality

```bash
# Type checking
npm run build

# Linting (if configured)
npm run lint
```

### Environment Variables

- `VITE_API_URL`: Base URL for the Financial Advisor API (default: `http://localhost:8000`)

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload dist/ directory to Netlify
```

### Docker (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 4173
CMD ["npm", "run", "preview"]
```

## API Response Format

The chat endpoint returns responses in this format:

```typescript
{
  message: string;           // AI-generated response
  session_id: string;        // Session identifier for continuity
  timestamp: string;         // ISO 8601 timestamp
  analysis_type: string;     // e.g., "bull_bear", "earnings"
  confidence: string;        // e.g., "high", "medium", "low"
  citations: string[];       // Data sources and metrics
  disclaimer: string;        // Financial disclaimer
}
```

## Troubleshooting

### Cannot connect to API

1. Verify the API is running: `curl http://localhost:8000/health`
2. Check CORS configuration in the API's `.env` file
3. Ensure `VITE_API_URL` in `.env` matches your API URL

### Build errors

1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Verify Node.js version:
   ```bash
   node --version  # Should be 18+
   ```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

TBD

## Related Projects

- [Financial Advisor Agent API](https://github.com/lemduc/financial-advisor-agent) - Backend API for this frontend
