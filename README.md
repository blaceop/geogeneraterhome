# Geohome - Generative Engine Optimization (GEO) System

A comprehensive solution for optimizing web pages for AI/LLM consumption by generating AI-friendly versions of web content.

## Project Overview

This system addresses the emerging need for Generative Engine Optimization (GEO), which involves optimizing websites not just for human users, but for AI agents, bots, and Large Language Models that increasingly access and interpret web content.

The solution provides:

- **Web Page Parsing**: Extract structured data from any HTML page
- **AI-Friendly Generation**: Create clean, structured versions optimized for AI consumption
- **Smart Detection**: Automatically identify AI vs human visitors
- **Adaptive Serving**: Serve appropriate content based on visitor type

## System Architecture

The system consists of four main components:

### 1. Page Parser (`src/parser/pageParser.ts`)
- Fetches and parses HTML content from any URL
- Extracts structured data including headings, paragraphs, media, metadata, and links
- Uses Cheerio for server-side DOM manipulation

### 2. GEO Generator (`src/generator/geoGenerator.ts`)
- Converts structured data into AI-friendly HTML
- Creates clean, semantic markup optimized for LLM consumption
- Also generates structured JSON data for API access

### 3. AI Detector (`src/utils/aiDetector.ts`)
- Identifies requests from AI agents, bots, and crawlers
- Uses multiple heuristics including User-Agent patterns, headers, and request characteristics
- Provides confidence scoring for detection accuracy

### 4. Smart Router (`src/server.ts`)
- Serves different content based on visitor type
- Delivers optimized pages to AI visitors
- Maintains original experience for human users

## Technical Stack

- **Node.js**: Runtime environment
- **Express**: Web framework for routing and middleware
- **Cheerio**: Server-side jQuery implementation for HTML parsing
- **Axios**: HTTP client for fetching web pages
- **TypeScript**: Type-safe JavaScript development

### Why Node.js?

Node.js was chosen for this project because:

1. **Fast I/O Operations**: Perfect for fetching and processing multiple web pages
2. **Single-threaded Event Loop**: Efficient for handling concurrent web scraping requests
3. **Rich Ecosystem**: Excellent libraries for web scraping (Cheerio) and HTTP requests (Axios)
4. **JavaScript Compatibility**: Can handle JavaScript-heavy sites that require execution
5. **Lightweight**: Lower resource usage compared to full browsers like Puppeteer

### Production Readiness

The system is production-ready for:
- Web scraping and content extraction
- AI-friendly content generation
- Traffic analysis and visitor classification

However, for production use, additional considerations are needed:

**Production Strengths:**
- Scalable event loop architecture handles concurrent requests efficiently
- TypeScript provides compile-time error checking
- Comprehensive error handling prevents crashes
- Modular architecture enables easy maintenance

**Production Considerations:**
- Need to implement rate limiting to prevent server overload
- Security validation for URLs is essential to prevent SSRF attacks
- Caching layer should be added to reduce redundant processing
- Monitoring and logging should be implemented for operational visibility
- More sophisticated AI detection rules may be needed for production environments

## API Endpoints

### `/parse/:url`
Parse a webpage and return structured JSON data

### `/geo/:url`
Generate and return an AI-friendly version of a webpage

### `/smart/:url`
Intelligently serve content based on visitor type (AI-friendly for bots, original for humans)

### `/api/structured/:url`
Return structured data in JSON format

### `/detect`
Test AI detection on the current request

## GEO Page Design Principles

The AI-friendly pages follow these principles:

1. **Clear Structure**: Semantic HTML with proper heading hierarchy
2. **Reduced Noise**: Removal of excessive styling and interactive elements
3. **Enhanced Semantics**: Rich metadata and structured content organization
4. **Machine Readability**: Clean markup optimized for parsing
5. **Content Preservation**: All meaningful content is retained and organized

## AI Access Identification Logic

The system uses multiple indicators to identify AI/bot traffic:

- User-Agent patterns containing "GPT", "ChatGPT", "OpenAI", "anthropic", "Claude", "Perplexity", "Copilot"
- Standard bot/crawler patterns
- Header characteristics typical of automated tools
- Explicit query parameters indicating AI mode

## Example Usage

Start the server:
```bash
npm install
npm run build
npm start
```

Then visit:
- `http://localhost:3000` - Main dashboard
- `http://localhost:3000/parse/https://example.com` - Parse a page
- `http://localhost:3000/geo/https://example.com` - Get AI-friendly version
- `http://localhost:3000/smart/https://example.com` - Smart routing based on visitor type

## Future Extensions

If more time were available, I would implement:

1. **Caching Layer**: Store parsed results to reduce redundant processing
2. **Advanced Parsing**: Handle SPAs and JavaScript-heavy sites with Puppeteer
3. **Configurable Rules**: Allow custom AI detection patterns
4. **Rate Limiting**: Prevent abuse of the parsing endpoints
5. **Security Scanning**: Validate URLs to prevent SSRF attacks
6. **Bulk Processing**: Handle multiple URLs in a single request
7. **Format Conversion**: Output in formats specifically designed for RAG systems

## Key Design Decisions

### Intermediate Data Structure
The system uses a well-defined intermediate representation (`PageStructure`) that allows for:
- Consistent data handling across components
- Easy extension with new content types
- Type safety throughout the pipeline

### Modular Architecture
Each component has a single responsibility:
- Parser: Extract content
- Generator: Transform content
- Detector: Classify visitors
- Router: Direct requests

### Flexible AI Detection
Rather than relying on a single indicator, the system combines multiple signals to improve accuracy and reduce false positives/negatives.

## Reflection on Approach

This implementation takes a "Level 2" approach with real web page parsing while maintaining flexibility for different complexity levels. The architecture supports both mock and real-world scenarios, making it suitable for both demonstration and production use.

The system balances the need for sophisticated AI detection with practical implementation considerations, providing a foundation that can be extended based on specific use cases.