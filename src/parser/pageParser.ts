import * as cheerio from 'cheerio';
import axios from 'axios';
import { PageStructure, Heading, Paragraph, MediaElement, Link, Metadata } from '../types';

/**
 * 网页解析器
 * 从HTML内容中提取结构化数据
 */
export class PageParser {
  /**
   * 从URL解析网页内容
   */
  public static async parseFromUrl(url: string): Promise<PageStructure> {
    try {
      // 获取网页内容
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; Geohome Bot/1.0)'
        },
        timeout: 10000
      });
      
      return this.parseHtml(response.data as string, url);
    } catch (error) {
      console.error(`Failed to fetch URL: ${url}`, error);
      throw new Error(`Could not fetch URL: ${url}`);
    }
  }

  /**
   * 解析HTML字符串为结构化数据
   */
  public static parseHtml(html: string, url: string): PageStructure {
    const $ = cheerio.load(html);

    // 提取标题
    const title = $('title').first().text().trim();

    // 提取元数据
    const metadata: Metadata = {};
    const metaTags = $('meta');
    
    metaTags.each((_, el) => {
      const name = $(el).attr('name') || $(el).attr('property') || '';
      const content = $(el).attr('content') || $(el).attr('value') || '';
      
      if (name.includes('description')) {
        metadata.description = content;
      } else if (name.includes('author')) {
        metadata.author = content;
      } else if (name.includes('keywords')) {
        metadata.keywords = content.split(',').map(k => k.trim());
      } else if (name.includes('article:published_time') || name.includes('date')) {
        metadata.publishedDate = content;
      }
    });

    // 提取标题元素 (h1-h6)
    const headings: Heading[] = [];
    $('h1, h2, h3, h4, h5, h6').each((_, el) => {
      const tagName = el.tagName.toLowerCase();
      const level = parseInt(tagName.charAt(1));
      const text = $(el).text().trim();
      
      if (text) {
        headings.push({ level, text });
      }
    });

    // 提取段落和文本内容
    const paragraphs: Paragraph[] = [];
    
    // 处理段落
    $('p').each((_, el) => {
      const text = $(el).text().trim();
      if (text) {
        paragraphs.push({ text, type: 'text' });
      }
    });
    
    // 处理列表项
    $('li').each((_, el) => {
      const text = $(el).text().trim();
      if (text) {
        paragraphs.push({ text, type: 'list-item' });
      }
    });
    
    // 处理块引用
    $('blockquote').each((_, el) => {
      const text = $(el).text().trim();
      if (text) {
        paragraphs.push({ text, type: 'blockquote' });
      }
    });
    
    // 处理代码块
    $('pre code, code').each((_, el) => {
      const text = $(el).text().trim();
      if (text) {
        paragraphs.push({ text, type: 'code' });
      }
    });

    // 提取媒体元素
    const media: MediaElement[] = [];
    
    // 图片
    $('img').each((_, el) => {
      const src = $(el).attr('src') || '';
      const alt = $(el).attr('alt') || '';
      const title = $(el).attr('title') || '';
      
      if (src) {
        media.push({
          type: 'image',
          src,
          alt,
          title
        });
      }
    });
    
    // 视频
    $('video').each((_, el) => {
      const src = $(el).attr('src') || '';
      const poster = $(el).attr('poster') || '';
      const title = $(el).attr('title') || '';
      
      if (src) {
        media.push({
          type: 'video',
          src,
          caption: poster,
          title
        });
      }
    });
    
    // iframe (通常是嵌入的视频或地图)
    $('iframe').each((_, el) => {
      const src = $(el).attr('src') || '';
      const title = $(el).attr('title') || '';
      const caption = $(el).attr('title') || $(el).attr('aria-label') || '';
      
      if (src) {
        media.push({
          type: 'iframe',
          src,
          title,
          caption
        });
      }
    });

    // 提取链接
    const links: Link[] = [];
    $('a[href]').each((_, el) => {
      const href = $(el).attr('href') || '';
      const text = $(el).text().trim();
      
      if (href && text) {
        links.push({ href, text });
      }
    });

    return {
      url,
      title,
      headings,
      paragraphs,
      media,
      metadata,
      links
    };
  }
}