import { ArrowRight, User as UserIcon, Mail, Lock, Eye, EyeOff, UserPlus, Shield } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import profileImage from 'figma:asset/89e0f2c80d30da48af9394efc6ec95205993d790.png';
import logo from 'figma:asset/9ca67a1c4eb723ee087bc3a0de1fa7fb75857dca.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمات المرور غير متطابقة');
      return;
    }

    if (!agreedToTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: profileImage
    };

    onSignUp(newUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFB] to-white flex items-center justify-center p-5" dir="rtl">
      <div className="w-full max-w-[440px]">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#666666] hover:text-[#0057B7] transition-colors mb-6 animate-fade-in"
        >
          <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-bold">رجوع</span>
        </button>

        {/* Logo Section */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-20 h-20 rounded-[24px] bg-gradient-to-br from-[#28A745] to-[#1e7e34] flex items-center justify-center mx-auto mb-4"
            style={{ boxShadow: '0 8px 32px rgba(40, 167, 69, 0.25)' }}
          >
            <img src={logo} alt="FRIGPACK" className="w-12 h-12 object-contain" />
          </div>
          <h1 className="text-[1.75rem] font-bold text-[#1A1A1A] mb-2" style={{ letterSpacing: '-0.02em' }}>
            إنشاء حساب جديد
          </h1>
          <p className="text-[#666666] text-sm font-medium">
            حجز مواعيد طبية وإدارية
          </p>
        </div>

        {/* Sign Up Form Card */}
        <div className="corporate-card p-8 mb-5 animate-scale-in">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#1A1A1A]">
                الاسم الكامل
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
                  <UserIcon className="text-[#999999] w-5 h-5" strokeWidth={1.5} />
                </div>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-[52px] pr-12 pl-4 text-sm text-[#1A1A1A] font-medium rounded-[14px] border-2 border-[#E3F2FD] bg-white focus:outline-none focus:border-[#28A745] focus:ring-4 focus:ring-[#28A745]/10 transition-all"
                  placeholder="عمر جابر"
                  required
                />
              </div>
            </div>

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
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full h-[52px] pr-12 pl-4 text-sm text-[#1A1A1A] font-medium rounded-[14px] border-2 border-[#E3F2FD] bg-white focus:outline-none focus:border-[#28A745] focus:ring-4 focus:ring-[#28A745]/10 transition-all"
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
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full h-[52px] pr-12 pl-12 text-sm text-[#1A1A1A] font-medium rounded-[14px] border-2 border-[#E3F2FD] bg-white focus:outline-none focus:border-[#28A745] focus:ring-4 focus:ring-[#28A745]/10 transition-all"
                  placeholder="••••••••"
                  dir="ltr"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#999999] hover:text-[#28A745] transition-colors z-10"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" strokeWidth={1.5} /> : <Eye className="w-5 h-5" strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#1A1A1A]">
                تأكيد كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
                  <Lock className="text-[#999999] w-5 h-5" strokeWidth={1.5} />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full h-[52px] pr-12 pl-12 text-sm text-[#1A1A1A] font-medium rounded-[14px] border-2 border-[#E3F2FD] bg-white focus:outline-none focus:border-[#28A745] focus:ring-4 focus:ring-[#28A745]/10 transition-all"
                  placeholder="••••••••"
                  dir="ltr"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#999999] hover:text-[#28A745] transition-colors z-10"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" strokeWidth={1.5} /> : <Eye className="w-5 h-5" strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start gap-3 p-5 rounded-[14px] bg-[#E8F5E9] border border-[#28A745]/20">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-0.5 w-5 h-5 rounded-md border-2 border-[#28A745] text-[#28A745] focus:ring-[#28A745] focus:ring-2 cursor-pointer"
              />
              <label htmlFor="terms" className="text-xs text-[#666666] cursor-pointer font-medium leading-relaxed">
                أوافق على{' '}
                <button type="button" onClick={onTerms} className="text-[#28A745] font-bold hover:underline">
                  الشروط والأحكام
                </button>
                {' '}و{' '}
                <button type="button" onClick={onPrivacy} className="text-[#28A745] font-bold hover:underline">
                  سياسة الخصوصية
                </button>
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full h-[52px] rounded-[14px] bg-[#28A745] text-white font-bold text-sm hover:bg-[#1e7e34] transition-all flex items-center justify-center gap-2 group"
              style={{ boxShadow: '0 4px 16px rgba(40, 167, 69, 0.25)' }}
            >
              <span>إنشاء الحساب</span>
              <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
            </button>

            {/* Security Notice */}
            <div className="bg-[#E3F2FD] border border-[#0057B7]/20 rounded-[14px] p-4 flex items-start gap-3">
              <Shield className="w-5 h-5 text-[#0057B7] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <p className="text-xs text-[#0057B7] font-medium leading-relaxed">
                معلوماتك آمنة معنا. نحن نستخدم أعلى معايير الأمان لحماية بياناتك الشخصية
              </p>
            </div>
          </form>
        </div>

        {/* Login Link */}
        <div className="text-center animate-fade-in">
          <p className="text-[#666666] text-sm font-medium">
            لديك حساب بالفعل؟{' '}
            <button
              onClick={onBack}
              className="text-[#0057B7] font-bold hover:text-[#004494] transition-colors"
            >
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}