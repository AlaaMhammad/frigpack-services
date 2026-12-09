import { useParams, Link } from 'react-router';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { getBlogPost } from '../data/blogData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const blogImages = {
  'medical app development': 'https://images.unsplash.com/photo-1767449441925-737379bc2c4d?w=1200',
  'progressive web app healthcare': 'https://images.unsplash.com/photo-1584981344761-87dee9aaa3a9?w=1200',
  'typescript programming': 'https://images.unsplash.com/photo-1672308627194-9a2c28daa17a?w=1200'
};

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPost(slug!);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[#1A1A1A] mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '32px' }}>
            المقال غير موجود
          </h1>
          <Link to="/blog" className="text-[#0057B7] hover:text-[#004494]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '16px' }}>
            العودة للمدونة
          </Link>
        </div>
      </div>
    );
  }

  // تحويل Markdown إلى HTML بشكل بس��ط
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: JSX.Element[] = [];
    let currentList: string[] = [];
    let isCodeBlock = false;
    let codeContent = '';

    lines.forEach((line, index) => {
      // Code blocks
      if (line.trim().startsWith('```')) {
        if (isCodeBlock) {
          elements.push(
            <pre key={`code-${index}`} className="bg-[#1A1A1A] text-[#28A745] p-6 rounded-[16px] mb-6 overflow-x-auto" style={{ fontFamily: 'monospace', fontSize: '14px', lineHeight: '1.6' }}>
              <code>{codeContent}</code>
            </pre>
          );
          codeContent = '';
          isCodeBlock = false;
        } else {
          isCodeBlock = true;
        }
        return;
      }

      if (isCodeBlock) {
        codeContent += line + '\n';
        return;
      }

      // Close current list if needed
      if (currentList.length > 0 && !line.trim().startsWith('-')) {
        elements.push(
          <ul key={`list-${index}`} className="text-[#1A1A1A] mb-6 mr-6" style={{ listStyleType: 'disc', fontSize: '18px', lineHeight: '1.8' }}>
            {currentList.map((item, i) => <li key={i} className="mb-2">{item}</li>)}
          </ul>
        );
        currentList = [];
      }

      // Headings
      if (line.startsWith('# ')) {
        elements.push(<h1 key={index} className="text-[#1A1A1A] mb-6 mt-12" style={{ fontWeight: 700, fontSize: '36px', lineHeight: '1.3' }}>{line.substring(2)}</h1>);
      } else if (line.startsWith('## ')) {
        elements.push(<h2 key={index} className="text-[#1A1A1A] mb-5 mt-10" style={{ fontWeight: 700, fontSize: '32px', lineHeight: '1.3' }}>{line.substring(3)}</h2>);
      } else if (line.startsWith('### ')) {
        elements.push(<h3 key={index} className="text-[#1A1A1A] mb-4 mt-8" style={{ fontWeight: 700, fontSize: '24px', lineHeight: '1.4' }}>{line.substring(4)}</h3>);
      } else if (line.startsWith('#### ')) {
        elements.push(<h4 key={index} className="text-[#1A1A1A] mb-3 mt-6" style={{ fontWeight: 700, fontSize: '20px', lineHeight: '1.4' }}>{line.substring(5)}</h4>);
      }
      // Lists
      else if (line.trim().startsWith('- ')) {
        currentList.push(line.substring(2));
      }
      // Paragraphs
      else if (line.trim() !== '') {
        // تحويل الروابط
        const linkRegex = /\[([^\]]+)\]\(([^\)]+)\)/g;
        const parts: (string | JSX.Element)[] = [];
        let lastIndex = 0;
        let match;

        while ((match = linkRegex.exec(line)) !== null) {
          if (match.index > lastIndex) {
            parts.push(line.substring(lastIndex, match.index));
          }
          parts.push(
            <a key={match.index} href={match[2]} className="text-[#0057B7] hover:text-[#004494] underline" style={{ fontWeight: 600 }} target="_blank" rel="noopener noreferrer">
              {match[1]}
            </a>
          );
          lastIndex = match.index + match[0].length;
        }
        
        if (lastIndex < line.length) {
          parts.push(line.substring(lastIndex));
        }

        // تحويل النص الغامق
        const boldRegex = /\*\*([^*]+)\*\*/g;
        const finalParts: (string | JSX.Element)[] = [];
        parts.forEach((part, partIndex) => {
          if (typeof part === 'string') {
            let partLastIndex = 0;
            let boldMatch;
            while ((boldMatch = boldRegex.exec(part)) !== null) {
              if (boldMatch.index > partLastIndex) {
                finalParts.push(part.substring(partLastIndex, boldMatch.index));
              }
              finalParts.push(<strong key={`${partIndex}-${boldMatch.index}`} style={{ fontWeight: 700 }}>{boldMatch[1]}</strong>);
              partLastIndex = boldMatch.index + boldMatch[0].length;
            }
            if (partLastIndex < part.length) {
              finalParts.push(part.substring(partLastIndex));
            }
          } else {
            finalParts.push(part);
          }
        });

        elements.push(
          <p key={index} className="text-[#1A1A1A] mb-6" style={{ fontWeight: 400, fontSize: '18px', lineHeight: '1.8' }}>
            {finalParts.length > 0 ? finalParts : line}
          </p>
        );
      }
    });

    // Close any remaining list
    if (currentList.length > 0) {
      elements.push(
        <ul key="final-list" className="text-[#1A1A1A] mb-6 mr-6" style={{ listStyleType: 'disc', fontSize: '18px', lineHeight: '1.8' }}>
          {currentList.map((item, i) => <li key={i} className="mb-2">{item}</li>)}
        </ul>
      );
    }

    return elements;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#E3F2FD]">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <Link to="/blog" className="flex items-center gap-2 text-[#0057B7] hover:text-[#004494] transition-colors">
            <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
            <span style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
              العودة للمدونة
            </span>
          </Link>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <ImageWithFallback
          src={blogImages[post.coverImage as keyof typeof blogImages]}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Category */}
        <div className="mb-4">
          <span className="inline-block bg-[#0057B7] text-white px-4 py-2 rounded-[12px]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
            {post.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-[#1A1A1A] mb-6" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '48px', lineHeight: '1.2' }}>
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-6 mb-12 pb-6 border-b border-[#E3F2FD]">
          <div className="flex items-center gap-2 text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
            <User className="w-5 h-5" strokeWidth={1.5} />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2 text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
            <Calendar className="w-5 h-5" strokeWidth={1.5} />
            <span>{new Date(post.date).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric', numberingSystem: 'latn' })}</span>
          </div>
          <div className="flex items-center gap-2 text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
            <Clock className="w-5 h-5" strokeWidth={1.5} />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Content */}
        <div 
          className="prose prose-lg max-w-none"
          dir="rtl"
          style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}
        >
          {renderContent(post.content)}
        </div>

        {/* Footer CTA */}
        <div className="mt-16 bg-gradient-to-br from-[#E3F2FD] to-[#E8F5E9] rounded-[32px] p-12 text-center">
          <h3 className="text-[#1A1A1A] mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '28px' }}>
            استمتعت بالمقال؟
          </h3>
          <p className="text-[#666666] mb-6 max-w-2xl mx-auto" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '16px', lineHeight: '1.8' }}>
            تواصل مع فريق Hoska Dev لمناقشة مشروعك القادم
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0057B7] hover:bg-[#004494] text-white px-8 py-4 rounded-[16px] transition-all"
              style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '16px', boxShadow: '0 4px 16px rgba(0, 87, 183, 0.3)' }}
            >
              زيارة موقع Hoska Dev
            </a>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F5F5] text-[#0057B7] px-8 py-4 rounded-[16px] transition-all border-2 border-[#0057B7]"
              style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '16px' }}
            >
              المزيد من المقالات
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}