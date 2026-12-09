import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/9ca67a1c4eb723ee087bc3a0de1fa7fb75857dca.png';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-5" dir="rtl">
        <div className="max-w-[440px] w-full mx-auto">
          <div className="corporate-card p-8 text-center animate-scale-in">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-[20px] bg-[#E8F5E9] flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-[#28A745]" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">تم إرسال الرابط!</h2>
            <p className="text-[#666666] text-sm font-medium mb-6 leading-relaxed">
              تم إرسال رابط إ��ادة عيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد الخاص بك.
            </p>
            <button
              onClick={onBack}
              className="w-full h-12 rounded-[14px] bg-[#0057B7] text-white font-bold text-sm hover:bg-[#004494] transition-all"
              style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.2)' }}
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Hero Image Section */}
      <div className="relative h-[280px] overflow-hidden">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1739298061768-41a8a7d8b38f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMHByb2Zlc3Npb25hbCUyMG1lZGljYWx8ZW58MXx8fHwxNzcyMjk4Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="مستشفى احترافي"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0057B7]/60 via-[#0057B7]/70 to-[#0057B7]/90"></div>
        <div className="absolute top-8 right-5">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white hover:text-white/80 transition-colors"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-sm font-bold">رجوع</span>
          </button>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
          <div className="w-20 h-20 rounded-[20px] bg-white/95 flex items-center justify-center mb-4"
            style={{ boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)' }}
          >
            <img src={logo} alt="FRIGPACK SERVICES" className="w-14 h-14 object-contain" />
          </div>
          <h1 className="text-white text-[2rem] font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
            استعادة كلمة المرور
          </h1>
          <p className="text-white/90 text-base font-medium">
            FRIGPACK SERVICES
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="px-5 -mt-8 pb-8">
        <div className="max-w-[440px] mx-auto">
          <div className="corporate-card p-6 animate-scale-in">
            <p className="text-[#666666] text-sm font-medium mb-6 text-center leading-relaxed">
              أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#1A1A1A]">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 pr-12 pl-4 text-sm text-[#1A1A1A] font-medium rounded-[14px] border border-[#E3F2FD] bg-white focus:outline-none focus:border-[#0057B7] focus:ring-2 focus:ring-[#0057B7]/10 transition-all"
                    placeholder="example@email.com"
                    dir="ltr"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-12 rounded-[14px] bg-[#0057B7] text-white font-bold text-sm hover:bg-[#004494] transition-all flex items-center justify-center gap-2"
                style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.2)' }}
              >
                <span>إرسال رابط الاستعادة</span>
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}