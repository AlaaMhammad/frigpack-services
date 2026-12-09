import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Calendar, Shield, Clock, CheckCircle2, Star, Mail, Phone, MapPin, Send, Smartphone, Globe, Zap, Menu, X } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import logo from 'figma:asset/9ca67a1c4eb723ee087bc3a0de1fa7fb75857dca.png';

export function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setFormSubmitted(false);
    }, 3000);
  };

  const testimonials = [
    {
      name: 'أحمد المالكي',
      role: 'مريض',
      rating: 5,
      text: 'تطبيق رائع وسهل الاستخدام. تمكنت من حجز موعدي الطبي في دقائق!'
    },
    {
      name: 'فاطمة السالم',
      role: 'مريضة',
      rating: 5,
      text: 'خدمة ممتازة ودعم فني سريع. أنصح الجميع باستخدامه.'
    },
    {
      name: 'محمد العتيبي',
      role: 'مريض',
      rating: 5,
      text: 'التطبيق احترافي جداً وجميع المعلومات الطبية محفوظة بشكل آمن.'
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-[#E3F2FD] z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="FRIGPACK SERVICES" className="w-12 h-12" />
              <div>
                <div className="text-[#0057B7]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '18px' }}>
                  FRIGPACK SERVICES
                </div>
                <div className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '12px' }}>
                  حجز المواعيد الطبية والإدارية
                </div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[#666666] hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}>
                الميزات
              </a>
              <a href="#testimonials" className="text-[#666666] hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}>
                آراء العملاء
              </a>
              <Link to="/blog" className="text-[#666666] hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}>
                المدونة
              </Link>
              <a href="#contact" className="text-[#666666] hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}>
                تواصل معنا
              </a>
              <Link
                to="/app"
                className="bg-[#0057B7] hover:bg-[#004494] text-white px-6 py-3 rounded-[16px] transition-all flex items-center gap-2"
                style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px', boxShadow: '0 4px 16px rgba(0, 87, 183, 0.3)' }}
              >
                <span>الدخول للتطبيق</span>
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-[#0057B7]"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-[#E3F2FD] pt-4">
              <div className="flex flex-col gap-4">
                <a href="#features" onClick={() => setIsMenuOpen(false)} className="text-[#666666] hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}>
                  الميزات
                </a>
                <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="text-[#666666] hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}>
                  آراء العملاء
                </a>
                <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="text-[#666666] hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}>
                  المدونة
                </Link>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-[#666666] hover:text-[#0057B7] transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}>
                  تواصل معنا
                </a>
                <Link
                  to="/app"
                  className="bg-[#0057B7] hover:bg-[#004494] text-white px-6 py-3 rounded-[16px] transition-all text-center"
                  style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}
                >
                  الدخول للتطبيق
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-[#E3F2FD] to-[#E8F5E9]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-[#1A1A1A] mb-6" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '56px', lineHeight: '1.2' }}>
                احجز موعدك الطبي بسهولة
              </h1>
              <p className="text-[#666666] mb-8" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '20px', lineHeight: '1.8' }}>
                منصة رقمية شاملة لحجز المواعيد الطبية والإدارية مع أفضل الأطباء والمراكز الصحية
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/app"
                  className="bg-[#0057B7] hover:bg-[#004494] text-white px-8 py-4 rounded-[16px] transition-all inline-flex items-center gap-2"
                  style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '18px', boxShadow: '0 4px 16px rgba(0, 87, 183, 0.3)' }}
                >
                  <span>ابدأ الآن</span>
                  <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
                </Link>
                <a
                  href="#features"
                  className="bg-white hover:bg-[#F5F5F5] text-[#0057B7] px-8 py-4 rounded-[16px] transition-all border-2 border-[#0057B7]"
                  style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '18px' }}
                >
                  اكتشف المزيد
                </a>
              </div>
              <div className="mt-12 flex items-center gap-8 text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#28A745]" strokeWidth={1.5} />
                  <span>آمن ومشفر</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#28A745]" strokeWidth={1.5} />
                  <span>متاح 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#28A745]" strokeWidth={1.5} />
                  <span>سهل الاستخدام</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758691461516-7e716e0ca135?w=800"
                alt="Medical Professional"
                className="w-full h-auto rounded-[32px]"
                style={{ boxShadow: '0 20px 60px rgba(0, 87, 183, 0.2)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '48px' }}>
              لماذا FRIGPACK SERVICES؟
            </h2>
            <p className="text-[#666666] max-w-3xl mx-auto" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '18px', lineHeight: '1.8' }}>
              نوفر لك تجربة متكاملة لإدارة مواعيدك الطبية والإدارية بكل سهولة وأمان
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Calendar className="w-8 h-8" strokeWidth={1.5} />,
                title: 'حجز سريع وسهل',
                description: 'احجز موعدك في دقائق مع واجهة بسيطة وسهلة الاستخدام'
              },
              {
                icon: <Shield className="w-8 h-8" strokeWidth={1.5} />,
                title: 'أمان عالي',
                description: 'جميع بياناتك الطبية محمية بأعلى معايير الأمان والتشفير'
              },
              {
                icon: <Clock className="w-8 h-8" strokeWidth={1.5} />,
                title: 'خدمة على مدار الساعة',
                description: 'احجز مواعيدك في أي وقت ومن أي مكان'
              },
              {
                icon: <Smartphone className="w-8 h-8" strokeWidth={1.5} />,
                title: 'تطبيق متقدم',
                description: 'تطبيق حديث يعمل على جميع الأجهزة والمنصات'
              },
              {
                icon: <Zap className="w-8 h-8" strokeWidth={1.5} />,
                title: 'سرعة فائقة',
                description: 'أداء عالي وتحميل سريع لتجربة مستخدم ممتازة'
              },
              {
                icon: <Globe className="w-8 h-8" strokeWidth={1.5} />,
                title: 'تغطية شاملة',
                description: 'شبكة واسعة من الأطباء والمراكز الصحية'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white border border-[#E3F2FD] rounded-[24px] p-8 hover:shadow-lg transition-all"
                style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.08)' }}
              >
                <div className="w-16 h-16 bg-[#E3F2FD] rounded-[16px] flex items-center justify-center text-[#0057B7] mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-[#1A1A1A] mb-3" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '20px' }}>
                  {feature.title}
                </h3>
                <p className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '16px', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#0057B7] to-[#004494]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-white mb-6" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '42px', lineHeight: '1.3' }}>
                حمّل التطبيق الآن
              </h2>
              <p className="text-white/90 mb-8" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '18px', lineHeight: '1.8' }}>
                متوفر على جميع المنصات - iOS و Android والويب. ابدأ باستخدام التطبيق في ثوانٍ.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://frigpackservices.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-[#F5F5F5] text-[#0057B7] px-8 py-4 rounded-[16px] transition-all inline-flex items-center gap-3"
                  style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '16px', boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)' }}
                >
                  <Smartphone className="w-5 h-5" strokeWidth={1.5} />
                  <span>فتح التطبيق</span>
                </a>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1730818876578-4f5ed7376b28?w=600"
                alt="Mobile App"
                className="w-full h-auto rounded-[32px]"
                style={{ boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '48px' }}>
              آراء عملائنا
            </h2>
            <p className="text-[#666666] max-w-3xl mx-auto" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '18px', lineHeight: '1.8' }}>
              اكتشف تجارب مستخدمينا مع FRIGPACK SERVICES
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white border border-[#E3F2FD] rounded-[24px] p-8"
                style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.08)' }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#FFB800] fill-[#FFB800]" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="text-[#666666] mb-6" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '16px', lineHeight: '1.8' }}>
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="text-[#1A1A1A]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '16px' }}>
                    {testimonial.name}
                  </div>
                  <div className="text-[#999999]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-br from-[#E3F2FD] to-[#E8F5E9]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[#1A1A1A] mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '48px' }}>
              تواصل معنا
            </h2>
            <p className="text-[#666666] max-w-3xl mx-auto" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '18px', lineHeight: '1.8' }}>
              هل لديك سؤال أو استفسار؟ فريقنا جاهز لمساعدتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white border border-[#E3F2FD] rounded-[24px] p-6 flex items-start gap-4" style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.08)' }}>
                <div className="w-12 h-12 bg-[#E3F2FD] rounded-[12px] flex items-center justify-center text-[#0057B7] flex-shrink-0">
                  <Mail className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '16px' }}>
                    البريد الإلكتروني
                  </div>
                  <a href="mailto:info@frigpackservices.site" className="text-[#0057B7] hover:underline" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }} dir="ltr">
                    info@frigpackservices.site
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#E3F2FD] rounded-[24px] p-6 flex items-start gap-4" style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.08)' }}>
                <div className="w-12 h-12 bg-[#E3F2FD] rounded-[12px] flex items-center justify-center text-[#0057B7] flex-shrink-0">
                  <Phone className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '16px' }}>
                    الهاتف
                  </div>
                  <a href="tel:+966501234567" className="text-[#0057B7] hover:underline" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }} dir="ltr">
                    +966 50 123 4567
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#E3F2FD] rounded-[24px] p-6 flex items-start gap-4" style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.08)' }}>
                <div className="w-12 h-12 bg-[#E3F2FD] rounded-[12px] flex items-center justify-center text-[#0057B7] flex-shrink-0">
                  <MapPin className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[#1A1A1A] mb-1" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '16px' }}>
                    العنوان
                  </div>
                  <div className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                    الرياض، المملكة العربية السعودية
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#0057B7] to-[#004494] rounded-[24px] p-6 text-white">
                <h3 className="mb-3" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '18px' }}>
                  تطوير بواسطة Hoska Dev
                </h3>
                <p className="text-white/90 mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px', lineHeight: '1.6' }}>
                  شريكك في تطوير التطبيقات الطبية والحلول الرقمية المبتكرة
                </p>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F5F5] text-[#0057B7] px-6 py-3 rounded-[12px] transition-all"
                  style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}
                >
                  <span>زيارة موقع Hoska Dev</span>
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="bg-white border border-[#E3F2FD] rounded-[24px] p-8" style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.08)' }}>
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-[#28A745]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-[#1A1A1A] mb-2" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '20px' }}>
                    تم الإرسال بنجاح!
                  </h3>
                  <p className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                    سنتواصل معك قريباً
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-[#1A1A1A] mb-2" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E3F2FD] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#0057B7] focus:border-transparent"
                      style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '15px' }}
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div>
                    <label className="block text-[#1A1A1A] mb-2" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E3F2FD] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#0057B7] focus:border-transparent"
                      style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '15px' }}
                      placeholder="example@email.com"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-[#1A1A1A] mb-2" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
                      رقم الهاتف
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E3F2FD] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#0057B7] focus:border-transparent"
                      style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '15px' }}
                      placeholder="+966 50 123 4567"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-[#1A1A1A] mb-2" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
                      الرسالة
                    </label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 border border-[#E3F2FD] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#0057B7] focus:border-transparent resize-none"
                      style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '15px' }}
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0057B7] hover:bg-[#004494] text-white px-6 py-4 rounded-[16px] transition-all flex items-center justify-center gap-2"
                    style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '16px', boxShadow: '0 4px 16px rgba(0, 87, 183, 0.3)' }}
                  >
                    <span>إرسال الرسالة</span>
                    <Send className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="FRIGPACK SERVICES" className="w-10 h-10" />
                <div>
                  <div style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '16px' }}>
                    FRIGPACK SERVICES
                  </div>
                </div>
              </div>
              <p className="text-white/70" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px', lineHeight: '1.6' }}>
                منصة حجز المواعيد الطبية والإدارية الأكثر تطوراً في المنطقة
              </p>
            </div>

            <div>
              <h3 className="mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '16px' }}>
                روابط سريعة
              </h3>
              <div className="space-y-2">
                <a href="#features" className="block text-white/70 hover:text-white transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                  الميزات
                </a>
                <a href="#testimonials" className="block text-white/70 hover:text-white transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                  آراء العملاء
                </a>
                <Link to="/blog" className="block text-white/70 hover:text-white transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                  المدونة
                </Link>
                <a href="#contact" className="block text-white/70 hover:text-white transition-colors" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                  تواصل معنا
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '16px' }}>
                الخدمات
              </h3>
              <div className="space-y-2">
                <div className="text-white/70" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                  مواعيد طبية عامة
                </div>
                <div className="text-white/70" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                  مواعيد تخصصية
                </div>
                <div className="text-white/70" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                  استشارات إدارية
                </div>
                <div className="text-white/70" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                  خدمات الطوارئ
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '16px' }}>
                تطوير بواسطة
              </h3>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors block mb-4"
                style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}
              >
                Hoska Dev
              </a>
              <p className="text-white/50" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '12px', lineHeight: '1.6' }}>
                شركة متخصصة في تطوير التطبيقات والحلول الرقمية
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/50" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
              © 2026 FRIGPACK SERVICES. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
