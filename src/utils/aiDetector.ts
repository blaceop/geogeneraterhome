import { Request } from 'express';
import { AIRequestDetection } from '../types';

/**
 * AI/Bot 请求检测器
 * 根据多种特征判断请求是否来自 AI、Bot 或代理
 */
export class AIDetector {
  /**
   * 检测请求是否来自 AI/Bot
   */
  public static detect(req: Request): AIRequestDetection {
    const userAgent = req.get('User-Agent') || '';
    const acceptHeader = req.get('Accept') || '';
    const secCHHeaders = req.headers;

    // AI/Bot 特征检测
    const aiIndicators = [
      // 常见的 AI User-Agent 模式
      /(?:GPT|ChatGPT|OpenAI|anthropic|Claude|Perplexity|Copilot)/i.test(userAgent),
      
      // 常见的爬虫/机器人 User-Agent
      /(?:bot|crawl|spider|scraper|agent|index|fetch|monitor|pingdom|uptimerobot)/i.test(userAgent),
      
      // AI 代理特有的头部
      acceptHeader.includes('application/json'),
      acceptHeader.includes('*/*'),
      
      // 特定的请求头模式
      !!secCHHeaders['sec-ch-ua'],
      !!secCHHeaders['sec-fetch-site'] && secCHHeaders['sec-fetch-site'] === 'none',
      
      // 查询参数中可能包含的 AI 相关标识
      req.query.ai === 'true' || req.query.mode === 'ai'
    ];

    // 计算 AI 检测得分
    const aiScore = aiIndicators.filter(Boolean).length;
    const totalChecks = aiIndicators.length;
    const confidence = totalChecks > 0 ? aiScore / totalChecks : 0;

    let reason = 'Unknown';
    
    if (/GPT|ChatGPT|OpenAI/i.test(userAgent)) {
      reason = 'OpenAI/ChatGPT bot detected';
    } else if (/anthropic/i.test(userAgent)) {
      reason = 'Anthropic Claude bot detected';
    } else if (/Perplexity/i.test(userAgent)) {
      reason = 'Perplexity bot detected';
    } else if (/Copilot/i.test(userAgent)) {
      reason = 'Microsoft Copilot bot detected';
    } else if (/bot|crawl|spider|scraper|agent/i.test(userAgent)) {
      reason = 'Standard web crawler detected';
    } else if (req.query.ai === 'true' || req.query.mode === 'ai') {
      reason = 'AI mode explicitly requested';
    } else if (confidence > 0.3) {
      reason = 'Multiple AI-like characteristics detected';
    }

    return {
      isAI: confidence > 0.2, // 如果超过20%的指标匹配，则认为是AI请求
      reason,
      confidence
    };
  }
}