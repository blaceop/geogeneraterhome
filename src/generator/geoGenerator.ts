import { PageStructure } from '../types';

/**
 * GEO（Generative Engine Optimization）页面生成器
 * 将结构化数据转换为AI友好的页面格式
 */
export class GEOGenerator {
  /**
   * 生成AI友好的GEO优化页面
   */
  public static generateAIFriendlyPage(pageData: PageStructure): string {
    const { title, headings, paragraphs, media, metadata, links } = pageData;
    
    // 生成页面的HTML内容
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title || 'AI-Friendly Page'} - GEO Optimized</title>
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  ${
    metadata.description 
      ? `<meta name="description" content="${metadata.description}">` 
      : ''
  }
  ${
    metadata.author 
      ? `<meta name="author" content="${metadata.author}">` 
      : ''
  }
  ${
    metadata.keywords && metadata.keywords.length > 0
      ? `<meta name="keywords" content="${metadata.keywords.join(',')}">`
      : ''
  }
  <!-- GEO Specific Meta Tags -->
  <meta name="generator" content="Geohome GEO Optimizer">
  <meta name="ai-friendly" content="true">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }
    header {
      border-bottom: 1px solid #eee;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .metadata {
      background-color: #f8f9fa;
      padding: 15px;
      border-radius: 5px;
      margin-bottom: 20px;
      border-left: 4px solid #007acc;
    }
    .heading {
      margin-top: 20px;
      margin-bottom: 10px;
    }
    .paragraph {
      margin-bottom: 15px;
    }
    .media-container {
      margin: 20px 0;
      border: 1px solid #ddd;
      border-radius: 5px;
      overflow: hidden;
    }
    .media-caption {
      padding: 10px;
      background-color: #f5f5f5;
      font-size: 0.9em;
    }
    .link-list {
      margin: 20px 0;
      padding-left: 20px;
    }
    .link-list li {
      margin-bottom: 8px;
    }
    footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #eee;
      color: #666;
      font-size: 0.9em;
    }
  </style>
</head>
<body>
  <header>
    <h1>${title || 'AI-Friendly Page'}</h1>
    ${
      metadata.description || metadata.author || metadata.publishedDate 
        ? `
    <div class="metadata">
      ${metadata.description ? `<p><strong>Description:</strong> ${metadata.description}</p>` : ''}
      ${metadata.author ? `<p><strong>Author:</strong> ${metadata.author}</p>` : ''}
      ${metadata.publishedDate ? `<p><strong>Published:</strong> ${metadata.publishedDate}</p>` : ''}
    </div>`
        : ''
    }
  </header>

  <main>
    <!-- Headings Section -->
    ${headings.length > 0 ? `
    <section class="headings-section">
      <h2>Document Structure</h2>
      <ul>
        ${headings.map(h => `<li><a href="#h${h.level}-${encodeURIComponent(h.text)}">${h.text}</a></li>`).join('\n        ')}
      </ul>
    </section>
    ` : ''}

    <!-- Content Section -->
    <section class="content-section">
      ${headings.map(heading => `
      <div class="heading">
        <h${heading.level} id="h${heading.level}-${encodeURIComponent(heading.text)}">${heading.text}</h${heading.level}>
      </div>
      `).join('\n      ')}

      ${paragraphs.map(p => `
      <div class="paragraph paragraph-${p.type}">
        <p>${p.text}</p>
      </div>
      `).join('\n      ')}

      <!-- Media Elements -->
      ${media.length > 0 ? `
      <section class="media-section">
        <h3>Media Elements</h3>
        ${media.map(m => {
          if (m.type === 'image') {
            return `
        <div class="media-container">
          <img src="${m.src}" alt="${m.alt || 'Image'}" style="width: 100%; height: auto;">
          ${m.caption ? `<div class="media-caption">${m.caption}</div>` : ''}
        </div>`;
          } else if (m.type === 'video') {
            return `
        <div class="media-container">
          <video controls src="${m.src}" style="width: 100%;">
            Your browser does not support the video tag.
          </video>
          ${m.caption ? `<div class="media-caption">${m.caption}</div>` : ''}
        </div>`;
          } else { // iframe
            return `
        <div class="media-container">
          <iframe src="${m.src}" width="100%" height="300" frameborder="0"></iframe>
          ${m.caption ? `<div class="media-caption">${m.caption}</div>` : ''}
        </div>`;
          }
        }).join('\n        ')}
      </section>
      ` : ''}
    </section>

    <!-- Links Section -->
    ${links.length > 0 ? `
    <section class="links-section">
      <h3>External References</h3>
      <ul class="link-list">
        ${links.map(link => `<li><a href="${link.href}">${link.text}</a></li>`).join('\n        ')}
      </ul>
    </section>
    ` : ''}
  </main>

  <footer>
    <p>Generated by Geohome GEO Optimizer for AI consumption</p>
    <p>Original URL: <a href="${pageData.url}">${pageData.url}</a></p>
    <p>This page is optimized for generative engine processing</p>
  </footer>
</body>
</html>
    `.trim();
  }

  /**
   * 生成结构化JSON表示（用于API响应）
   */
  public static generateStructuredData(pageData: PageStructure): object {
    return {
      geo_version: "1.0",
      timestamp: new Date().toISOString(),
      source_url: pageData.url,
      title: pageData.title,
      headings: pageData.headings,
      paragraphs: pageData.paragraphs,
      media: pageData.media,
      metadata: pageData.metadata,
      links: pageData.links,
      summary: {
        heading_count: pageData.headings.length,
        paragraph_count: pageData.paragraphs.length,
        media_count: pageData.media.length,
        link_count: pageData.links.length
      }
    };
  }
}