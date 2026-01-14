import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { AIDetector } from './utils/aiDetector';
import { PageParser } from './parser/pageParser';
import { GEOGenerator } from './generator/geoGenerator';
import { PageStructure } from './types';

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务
app.use('/assets', express.static('public/assets'));

// 主页路由
app.get('/', (req: Request, res: Response) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Geohome - GEO Optimization System</title>
      <meta charset="utf-8">
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
          line-height: 1.6;
        }
        .api-endpoints {
          background-color: #f5f5f5;
          padding: 15px;
          border-radius: 5px;
          margin: 20px 0;
        }
        .endpoint {
          margin: 10px 0;
          padding: 10px;
          background: white;
          border-left: 4px solid #007acc;
        }
      </style>
    </head>
    <body>
      <h1>Geohome - GEO (Generative Engine Optimization) System</h1>
      <p>This system optimizes web pages for AI/LLM consumption by generating AI-friendly versions of web content.</p>
      
      <div class="api-endpoints">
        <h2>API Endpoints</h2>
        <div class="endpoint">
          <strong>GET /parse/:url</strong><br>
          Parse a webpage and return structured data<br>
          Example: <a href="/parse/https://example.com">/parse/https://example.com</a>
        </div>
        <div class="endpoint">
          <strong>GET /geo/:url</strong><br>
          Generate AI-friendly version of a webpage<br>
          Example: <a href="/geo/https://example.com">/geo/https://example.com</a>
        </div>
        <div class="endpoint">
          <strong>GET /detect</strong><br>
          Test AI detection on current request
        </div>
      </div>
      
      <h2>How it Works</h2>
      <ol>
        <li><strong>Parse</strong>: Extract structured data from web pages</li>
        <li><strong>Detect</strong>: Identify if request is from AI/Bot or human</li>
        <li><strong>Generate</strong>: Create AI-friendly optimized version</li>
        <li><strong>Serve</strong>: Deliver appropriate content based on visitor type</li>
      </ol>
    </body>
    </html>
  `);
});

// AI检测端点 - 用于测试
app.get('/detect', (req: Request, res: Response) => {
  const detection = AIDetector.detect(req);
  res.json(detection);
});

// 解析网页端点
app.get('/parse/:url(*)', async (req: Request, res: Response) => {
  try {
    const url = decodeURIComponent(req.params.url);
    
    // 验证URL格式
    new URL(url);
    
    const pageData = await PageParser.parseFromUrl(url);
    res.json(pageData);
  } catch (error: any) {
    res.status(400).json({
      error: 'Invalid URL or parsing failed',
      message: error.message
    });
  }
});

// GEO优化页面端点
app.get('/geo/:url(*)', async (req: Request, res: Response) => {
  try {
    const url = decodeURIComponent(req.params.url);
    
    // 验证URL格式
    new URL(url);
    
    const pageData = await PageParser.parseFromUrl(url);
    const geoPage = GEOGenerator.generateAIFriendlyPage(pageData);
    
    res.send(geoPage);
  } catch (error: any) {
    res.status(400).json({
      error: 'Invalid URL or generation failed',
      message: error.message
    });
  }
});

// 智能路由 - 根据访问者类型提供不同内容
app.get('/smart/:url(*)', async (req: Request, res: Response) => {
  try {
    const url = decodeURIComponent(req.params.url);
    new URL(url);
    
    // 检测是否为AI访问
    const detection = AIDetector.detect(req);
    
    if (detection.isAI) {
      // 如果是AI访问，返回GEO优化页面
      const pageData = await PageParser.parseFromUrl(url);
      const geoPage = GEOGenerator.generateAIFriendlyPage(pageData);
      
      res.setHeader('X-AI-Response', 'true');
      res.setHeader('X-Detection-Reason', detection.reason);
      res.setHeader('X-Detection-Confidence', detection.confidence.toString());
      
      res.send(geoPage);
    } else {
      // 如果是人类访问，重定向到原始URL
      res.redirect(url);
    }
  } catch (error: any) {
    res.status(400).json({
      error: 'Invalid URL or processing failed',
      message: error.message
    });
  }
});

// API端点：返回结构化数据
app.get('/api/structured/:url(*)', async (req: Request, res: Response) => {
  try {
    const url = decodeURIComponent(req.params.url);
    new URL(url);
    
    const pageData = await PageParser.parseFromUrl(url);
    const structuredData = GEOGenerator.generateStructuredData(pageData);
    
    res.json(structuredData);
  } catch (error: any) {
    res.status(400).json({
      error: 'Invalid URL or processing failed',
      message: error.message
    });
  }
});

// 错误处理中间件
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404处理
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`Geohome GEO Optimization Server is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to access the dashboard`);
});

export default app;