import { User, LogOut, UserCircle, HelpCircle, Shield, FileText, Trash2, ChevronLeft, Phone, Mail, MapPin, Calendar, Briefcase, Heart } from 'lucide-react';
import { User as UserType } from '../App';
import profileImage from 'figma:asset/89e0f2c80d30da48af9394efc6ec95205993d790.png';
import medicalRecordsImage from 'figma:asset/e6e09100a9cef2bdc746ca74c3551275c4974153.png';
import insuranceImage from 'figma:asset/25175b83cf2a891db00971c9c211241b873105fa.png';

interface ProfileProps {
  user: UserType;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms }: ProfileProps) {
  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Profile Header */}
      <div className="px-5 pt-8 pb-6 border-b border-[#E3F2FD]">
        <div className="animate-fade-in-up">
          <h1 className="text-[2rem] font-bold text-[#1A1A1A] mb-2" style={{ letterSpacing: '-0.02em' }}>
            حسابي
          </h1>
          <p className="text-[#666666] text-base font-medium">
            معلوماتك الشخصية والإعدادات
          </p>
        </div>
      </div>

      {/* Profile Card with Image */}
      <div className="px-5 pt-6 mb-6">
        <div 
          className="corporate-card overflow-hidden animate-fade-in-up"
          style={{ animationDelay: '0.05s' }}
        >
          {/* Profile Image */}
          <div className="h-[200px] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0057B7]/5 to-[#0057B7]/10"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <img 
                src={profileImage} 
                alt="عمر جابر"
                className="w-32 h-32 rounded-full object-cover border-4 border-white"
                style={{ boxShadow: '0 8px 32px rgba(0, 87, 183, 0.15)' }}
              />
            </div>
          </div>
          
          {/* User Info */}
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-1">
              عمر جابر
            </h2>
            <p className="text-[#666666] text-sm font-medium mb-4">
              عضو منذ يناير 2024
            </p>
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E3F2FD]">
              <div className="w-2 h-2 rounded-full bg-[#0057B7]"></div>
              <span className="text-sm font-bold text-[#0057B7]">عضو نشط</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="px-5 mb-6">
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">
          معلومات الاتصال
        </h3>
        
        <div className="corporate-card p-5 space-y-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {/* Phone */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
              <Phone className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-[#999999] font-medium mb-1">رقم الجوال</p>
              <p className="text-base text-[#1A1A1A] font-bold" dir="ltr">+966 50 123 4567</p>
            </div>
          </div>
          
          <div className="divider-corporate"></div>
          
          {/* Email */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-[#999999] font-medium mb-1">البريد الإلكتروني</p>
              <p className="text-base text-[#1A1A1A] font-bold" dir="ltr">omar.jaber@email.com</p>
            </div>
          </div>
          
          <div className="divider-corporate"></div>
          
          {/* Location */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
              <MapPin className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-[#999999] font-medium mb-1">العنوان</p>
              <p className="text-base text-[#1A1A1A] font-bold">الرياض، المملكة العربية السعودية</p>
            </div>
          </div>
          
          <div className="divider-corporate"></div>
          
          {/* Birth Date */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[14px] bg-[#E8F5E9] flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#28A745]" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-[#999999] font-medium mb-1">تاريخ الميلاد</p>
              <p className="text-base text-[#1A1A1A] font-bold">15 مارس 1990</p>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Information */}
      <div className="px-5 mb-6">
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">
          المعلومات الطبية
        </h3>
        
        <div className="space-y-4">
          {/* Medical Records */}
          <div className="corporate-card overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-stretch h-[140px] gap-0">
              <div className="flex-shrink-0 w-28 h-full overflow-hidden">
                <img 
                  src={medicalRecordsImage} 
                  alt="السجل الطبي"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <div className="w-10 h-10 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center">
                      <Heart className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-base font-bold text-[#1A1A1A] mb-1">
                        السجل الطبي
                      </h4>
                      <p className="text-sm text-[#666666] font-medium">
                        فصيلة الدم: O+
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#0057B7]">
                  <span className="text-sm font-bold">عرض التفاصيل</span>
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>

          {/* Insurance */}
          <div className="corporate-card overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-stretch h-[140px] gap-0">
              <div className="flex-shrink-0 w-28 h-full overflow-hidden">
                <img 
                  src={insuranceImage} 
                  alt="التأمين الطبي"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <div className="w-10 h-10 rounded-[12px] bg-[#E8F5E9] flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-[#28A745]" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-base font-bold text-[#1A1A1A] mb-1">
                        التأمين الطبي
                      </h4>
                      <p className="text-sm text-[#666666] font-medium">
                        رقم البوليصة: 123456789
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#28A745]">
                  <span className="text-sm font-bold">عرض التفاصيل</span>
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Options */}
      <div className="px-5 mb-6">
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">
          الإعدادات
        </h3>
        
        <div className="space-y-3">
          {/* Account Info */}
          <button
            onClick={onAccountInfo}
            className="w-full corporate-card p-5 text-right group animate-fade-in-up"
            style={{ animationDelay: '0.25s' }}
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
                <UserCircle className="w-6 h-6 text-[#0057B7]" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-[#1A1A1A] mb-1">
                  تعديل الحساب
                </h3>
                <p className="text-sm text-[#666666] font-medium">
                  تحديث معلوماتك الشخصية
                </p>
              </div>
              <div className="flex-shrink-0">
                <ChevronLeft className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
              </div>
            </div>
          </button>

          {/* Help */}
          <button
            onClick={onHelp}
            className="w-full corporate-card p-5 text-right group animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
                <HelpCircle className="w-6 h-6 text-[#0057B7]" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-[#1A1A1A] mb-1">
                  المساعدة والدعم
                </h3>
                <p className="text-sm text-[#666666] font-medium">
                  احصل على المساعدة التي تحتاجها
                </p>
              </div>
              <div className="flex-shrink-0">
                <ChevronLeft className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
              </div>
            </div>
          </button>

          {/* Privacy */}
          <button
            onClick={onPrivacy}
            className="w-full corporate-card p-5 text-right group animate-fade-in-up"
            style={{ animationDelay: '0.35s' }}
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#0057B7]" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-[#1A1A1A] mb-1">
                  سياسة الخصوصية
                </h3>
                <p className="text-sm text-[#666666] font-medium">
                  كيف نحمي بياناتك
                </p>
              </div>
              <div className="flex-shrink-0">
                <ChevronLeft className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
              </div>
            </div>
          </button>

          {/* Terms */}
          <button
            onClick={onTerms}
            className="w-full corporate-card p-5 text-right group animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#0057B7]" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-[#1A1A1A] mb-1">
                  الشروط والأحكام
                </h3>
                <p className="text-sm text-[#666666] font-medium">
                  شروط استخدام الخدمة
                </p>
              </div>
              <div className="flex-shrink-0">
                <ChevronLeft className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="px-5 space-y-3">
        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full corporate-card p-5 text-right group animate-fade-in-up"
          style={{ animationDelay: '0.45s' }}
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#FFF3CD] flex items-center justify-center">
              <LogOut className="w-6 h-6 text-[#856404]" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-[#1A1A1A] mb-1">
                تسجيل الخروج
              </h3>
              <p className="text-sm text-[#666666] font-medium">
                الخروج من حسابك بأمان
              </p>
            </div>
          </div>
        </button>

        {/* Delete Account */}
        <button
          onClick={onDeleteAccount}
          className="w-full corporate-card p-5 text-right group animate-fade-in-up border-[#FEE2E2]"
          style={{ animationDelay: '0.5s' }}
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#FEE2E2] flex items-center justify-center">
              <Trash2 className="w-6 h-6 text-[#DC3545]" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-[#DC3545] mb-1">
                حذف الحساب
              </h3>
              <p className="text-sm text-[#666666] font-medium">
                حذف حسابك بشكل نهائي
              </p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
