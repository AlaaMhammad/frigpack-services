import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, LogIn, ArrowRight, Home } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import profileImage from 'figma:asset/89e0f2c80d30da48af9394efc6ec95205993d790.png';
import logo from 'figma:asset/9ca67a1c4eb723ee087bc3a0de1fa7fb75857dca.png';

interface User {
  name: string;
  email: string;
  photoURL: string;
}

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      name: 'عمر جابر',
      email: email,
      photoURL: profileImage
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFB] to-white flex items-center justify-center p-5" dir="rtl">
      {/* Back to Website Button */}
      <Link
        to="/"
        className="fixed top-6 left-6 bg-white hover:bg-[#F5F5F5] text-[#0057B7] px-4 py-2.5 rounded-[12px] transition-all flex items-center gap-2 border border-[#E3F2FD] z-10"
        style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px', boxShadow: '0 4px 12px rgba(0, 87, 183, 0.1)' }}
      >
        <Home className="w-4 h-4" strokeWidth={1.5} />
        <span>العودة للموقع</span>
      </Link>

      <div className="w-full max-w-[440px]">
        {/* Logo Section */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-20 h-20 rounded-[24px] bg-gradient-to-br from-[#0057B7] to-[#003d82] flex items-center justify-center mx-auto mb-4"
            style={{ boxShadow: '0 8px 32px rgba(0, 87, 183, 0.25)' }}
          >
            <img src={logo} alt="FRIGPACK" className="w-12 h-12 object-contain" />
          </div>
          <h1 className="text-[1.75rem] font-bold text-[#1A1A1A] mb-2" style={{ letterSpacing: '-0.02em' }}>
            FRIGPACK SERVICES
          </h1>
          <p className="text-[#666666] text-sm font-medium">
            frigpackservices.site
          </p>
        </div>

        {/* Login Form Card */}
        <div className="corporate-card p-8 mb-5 animate-scale-in">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-1">
              تسجيل الدخول
            </h2>
            <p className="text-sm text-[#666666] font-medium">
              مرحباً بعودتك، أدخل بياناتك للمتابعة
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#1A1A1A]">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
                  <Mail className="text-[#999999] w-5 h-5" strokeWidth={1.5} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-[52px] pr-12 pl-4 text-sm text-[#1A1A1A] font-medium rounded-[14px] border-2 border-[#E3F2FD] bg-white focus:outline-none focus:border-[#0057B7] focus:ring-4 focus:ring-[#0057B7]/10 transition-all"
                  placeholder="example@email.com"
                  dir="ltr"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#1A1A1A]">
                كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
                  <Lock className="text-[#999999] w-5 h-5" strokeWidth={1.5} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-[52px] pr-12 pl-12 text-sm text-[#1A1A1A] font-medium rounded-[14px] border-2 border-[#E3F2FD] bg-white focus:outline-none focus:border-[#0057B7] focus:ring-4 focus:ring-[#0057B7]/10 transition-all"
                  placeholder="••••••••"
                  dir="ltr"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#999999] hover:text-[#0057B7] transition-colors z-10"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" strokeWidth={1.5} /> : <Eye className="w-5 h-5" strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-sm text-[#0057B7] font-bold hover:text-[#004494] transition-colors"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-[52px] rounded-[14px] bg-[#0057B7] text-white font-bold text-sm hover:bg-[#004494] transition-all flex items-center justify-center gap-2 group"
              style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.25)' }}
            >
              <span>تسجيل الدخول</span>
              <LogIn className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" strokeWidth={1.5} />
            </button>
          </form>
        </div>

        {/* Sign Up Section */}
        <div className="corporate-card p-6 mb-5 animate-fade-in">
          <div className="text-center">
            <p className="text-[#666666] text-sm mb-4 font-medium">
              ليس لديك حساب؟
            </p>
            <button
              onClick={onSignUp}
              className="w-full h-[52px] rounded-[14px] bg-[#E8F5E9] text-[#28A745] font-bold text-sm hover:bg-[#28A745] hover:text-white transition-all flex items-center justify-center gap-2 group"
            >
              <span>إنشاء حساب جديد</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-[4px] transition-transform" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex items-center justify-center gap-4 text-xs text-[#999999] font-medium animate-fade-in">
          <button
            onClick={onPrivacy}
            className="hover:text-[#0057B7] transition-colors"
          >
            سياسة الخصوصية
          </button>
          <span>•</span>
          <button
            onClick={onTerms}
            className="hover:text-[#0057B7] transition-colors"
          >
            الشروط والأحكام
          </button>
        </div>
      </div>
    </div>
  );
}