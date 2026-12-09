import { Link } from 'react-router';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { getAllBlogPosts } from '../data/blogData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const blogImages = {
  'medical app development': 'https://images.unsplash.com/photo-1767449441925-737379bc2c4d?w=800',
  'progressive web app healthcare': 'https://images.unsplash.com/photo-1584981344761-87dee9aaa3a9?w=800',
  'typescript programming': 'https://images.unsplash.com/photo-1672308627194-9a2c28daa17a?w=800'
};

export function Blog() {
  const posts = getAllBlogPosts();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#E3F2FD]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-[#0057B7] hover:text-[#004494] transition-colors">
              <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              <span style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
                العودة للموقع
              </span>
            </Link>
            <h1 className="text-[#1A1A1A]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '24px' }}>
              المدونة
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '40px' }}>
            مقالات تقنية
          </h2>
          <p className="text-[#666666] max-w-2xl mx-auto" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '18px', lineHeight: '1.8' }}>
            اكتشف أحدث الممارسات في تطوير البرمجيات والتطبيقات الطبية مع فريق Hoska Dev
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link 
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group bg-white border border-[#E3F2FD] rounded-[24px] overflow-hidden hover:shadow-lg transition-all duration-300"
              style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.08)' }}
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={blogImages[post.coverImage as keyof typeof blogImages]}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-[#0057B7] text-white px-3 py-1.5 rounded-[12px]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '12px' }}>
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-[#1A1A1A] mb-3 group-hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '20px', lineHeight: '1.4' }}>
                  {post.title}
                </h3>
                
                <p className="text-[#666666] mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px', lineHeight: '1.6' }}>
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-[#999999]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '12px' }}>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" strokeWidth={1.5} />
                    <span>{new Date(post.date).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric', numberingSystem: 'latn' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" strokeWidth={1.5} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-[#E3F2FD] to-[#E8F5E9] rounded-[32px] p-12">
          <h3 className="text-[#1A1A1A] mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '28px' }}>
            هل تحتاج لمشروع مخصص؟
          </h3>
          <p className="text-[#666666] mb-6 max-w-2xl mx-auto" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '16px', lineHeight: '1.8' }}>
            تواصل مع فريق Hoska Dev للحصول على استشارة مجانية حول مشروعك
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0057B7] hover:bg-[#004494] text-white px-8 py-4 rounded-[16px] transition-all"
            style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '16px', boxShadow: '0 4px 16px rgba(0, 87, 183, 0.3)' }}
          >
            زيارة موقع Hoska Dev
          </a>
        </div>
      </main>
    </div>
  );
}
