# AI Agent Instructions for LAM Project

## Project Overview
This is a Next.js project integrating LangChain, Ollama, and DataStax Astra DB for AI-powered document processing and vector search capabilities.

## Key Architecture Components

### 1. Application Structure
- `app/` - Next.js App Router structure
  - `api/chat/` - API endpoints for chat functionality
  - `assets/` - Global styles and layout components
  - `page.tsx` - Main application page

### 2. Core Functionality
- Vector Database Integration with Astra DB
- Web Scraping using Puppeteer
- Document Processing with LangChain
- Local LLM Integration using Ollama

## Development Workflows

### Environment Setup
1. Required environment variables (must be in `.env`):
```
ASTRA_DB_NAMESPACE=
ASTRA_DB_COLLECTION=
ASTRA_DB_API_ENDPOINT=
ASTRA_DB_APPLICATION_TOKEN=
OPENROUTER_API_KEY=
OPENROUTER_EMBEDDING_MODEL=
```

⚠️ IMPORTANT: Never commit API keys or tokens. They should be stored in `.env` and added to `.gitignore`.

### Local Development
1. Start the development server:
```bash
npm run dev
```
2. Access the application at http://localhost:3000

### Data Processing Pipeline
1. Web Scraping: Uses PuppeteerWebBaseLoader for content extraction
2. Text Processing: Implements RecursiveCharacterTextSplitter for chunk management
3. Vector Embedding: Utilizes OpenAI-compatible embeddings via OpenRouter
4. Storage: Manages vector data in Astra DB collections

## Project-Specific Patterns

### Vector Search Implementation
- Default embedding dimension: 1536 (compatible with OpenAI models)
- Supported similarity metrics: dot_product, cosine, euclidean
- Example in `loadSampleData()` shows the standard pattern for processing and storing embeddings

### Error Handling
- Environment variables are strictly typed with runtime checks
- Comprehensive error catching in async operations
- Graceful fallback for web scraping failures

### Integration Points
1. Astra DB Client Configuration
2. OpenRouter API for embeddings
3. Local Ollama server (default: http://localhost:11434)

## Key Files
- `app/api/chat/route.ts` - Chat API implementation
- `app/page.tsx` - Main application interface
- Database scripts in `scripts/` directory

## Conventions
1. Use TypeScript for type safety
2. Async/await pattern for all asynchronous operations
3. Environment variables must be validated at runtime
4. Vector operations should include error handling and logging

## Common Tasks
1. Adding new data sources:
   - Add URLs to `lamData` array
   - Follow the existing pattern in `loadSampleData()`
2. Modifying embedding configuration:
   - Update `EMBEDDING_DIMENSION` constant
   - Adjust `OpenAIEmbeddings` configuration as needed

Remember to check the [Next.js App Router documentation](https://nextjs.org/docs) for routing and API implementation details.
