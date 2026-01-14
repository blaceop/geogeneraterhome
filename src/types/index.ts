export interface PageStructure {
  url: string;
  title: string;
  headings: Heading[];
  paragraphs: Paragraph[];
  media: MediaElement[];
  metadata: Metadata;
  links: Link[];
}

export interface Heading {
  level: number; // 1-6 for h1-h6
  text: string;
}

export interface Paragraph {
  text: string;
  type: 'text' | 'list-item' | 'blockquote' | 'code';
}

export interface MediaElement {
  type: 'image' | 'video' | 'iframe';
  src: string;
  alt?: string;
  caption?: string;
  title?: string;
}

export interface Link {
  href: string;
  text: string;
}

export interface Metadata {
  description?: string;
  author?: string;
  keywords?: string[];
  publishedDate?: string;
}

export interface AIRequestDetection {
  isAI: boolean;
  reason: string;
  confidence: number;
}