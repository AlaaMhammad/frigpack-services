import { User } from '../App';
import { useState } from 'react';
import { ChevronRight, Camera, User as UserIcon, Mail, Phone, Save, Shield, MapPin, Calendar } from 'lucide-react';
import profileImage from 'figma:asset/89e0f2c80d30da48af9394efc6ec95205993d790.png';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '+966 50 123 4567',
    birthDate: '15 مارس 1990',
    address: 'الرياض، المملكة العربية السعودية'
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Header */}
      <div className="px-5 pt-8 pb-6 border-b border-[#E3F2FD]">
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-[#0057B7] hover:text-[#004494] transition-colors"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-bold">رجوع</span>
        </button>

        <div className="animate-fade-in-up">
          <h1 className="text-[2rem] font-bold text-[#1A1A1A] mb-2" style={{ letterSpacing: '-0.02em' }}>
            تعديل الحساب
          </h1>
          <p className="text-[#666666] text-base font-medium">
            تحديث معلوماتك الشخصية
          </p>
        </div>
      </div>

      {/* Profile Picture Section */}
      <div className="px-5 pt-6 mb-6">
        <div className="corporate-card p-6 animate-fade-in-up">
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <img 
                src={formData.photoURL} 
                alt={formData.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-[#E3F2FD]"
                style={{ boxShadow: '0 8px 32px rgba(0, 87, 183, 0.15)' }}
              />
              <button
                onClick={() => setShowImagePicker(!showImagePicker)}
                className="absolute bottom-0 right-0 w-12 h-12 bg-[#0057B7] rounded-full flex items-center justify-center hover:bg-[#004494] transition-all"
                style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.3)' }}
              >
                <Camera className="w-5 h-5 text-white" strokeWidth={1.5} />
              </button>
            </div>
            <p className="text-sm text-[#666666] font-medium">انقر لتغيير الصورة</p>
          </div>

          {/* Image Picker */}
          {showImagePicker && (
            <div className="mt-6 p-5 bg-[#E3F2FD] rounded-[16px]">
              <h3 className="text-sm text-[#1A1A1A] font-bold mb-4">اختر صورة:</h3>
              <div className="grid grid-cols-4 gap-3">
                {avatarOptions.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageSelect(url)}
                    className={`relative rounded-full overflow-hidden transition-all ${
                      formData.photoURL === url 
                        ? 'ring-4 ring-[#0057B7]' 
                        : 'ring-2 ring-transparent hover:ring-[#BBDEFB]'
                    }`}
                  >
                    <img src={url} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Form Fields */}
      <div className="px-5 space-y-4 mb-6">
        {/* Name Input */}
        <div className="corporate-card p-5 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
          <label className="block text-xs text-[#999999] font-medium mb-3">الاسم الكامل</label>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center flex-shrink-0">
              <UserIcon className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="flex-1 text-base text-[#1A1A1A] font-bold bg-transparent border-none outline-none"
              placeholder="الاسم الكامل"
            />
          </div>
        </div>

        {/* Email Input */}
        <div className="corporate-card p-5 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <label className="block text-xs text-[#999999] font-medium mb-3">البريد الإلكتروني</label>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
            </div>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="flex-1 text-base text-[#1A1A1A] font-bold bg-transparent border-none outline-none"
              placeholder="example@email.com"
              dir="ltr"
            />
          </div>
        </div>

        {/* Phone Input */}
        <div className="corporate-card p-5 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <label className="block text-xs text-[#999999] font-medium mb-3">رقم الجوال</label>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
            </div>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="flex-1 text-base text-[#1A1A1A] font-bold bg-transparent border-none outline-none"
              placeholder="+966 5X XXX XXXX"
              dir="ltr"
            />
          </div>
        </div>

        {/* Birth Date Input */}
        <div className="corporate-card p-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <label className="block text-xs text-[#999999] font-medium mb-3">تاريخ الميلاد</label>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[14px] bg-[#E8F5E9] flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5 text-[#28A745]" strokeWidth={1.5} />
            </div>
            <input
              type="text"
              value={formData.birthDate}
              onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              className="flex-1 text-base text-[#1A1A1A] font-bold bg-transparent border-none outline-none"
              placeholder="15 مارس 1990"
            />
          </div>
        </div>

        {/* Address Input */}
        <div className="corporate-card p-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          <label className="block text-xs text-[#999999] font-medium mb-3">العنوان</label>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
            </div>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="flex-1 text-base text-[#1A1A1A] font-bold bg-transparent border-none outline-none"
              placeholder="العنوان"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="px-5 mb-6">
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-[16px] bg-[#0057B7] text-white font-bold text-base hover:bg-[#004494] transition-all flex items-center justify-center gap-3 animate-fade-in-up"
          style={{ 
            animationDelay: '0.3s',
            boxShadow: '0 8px 24px rgba(0, 87, 183, 0.25)'
          }}
        >
          <Save className="w-5 h-5" strokeWidth={1.5} />
          <span>حفظ التغييرات</span>
        </button>
      </div>

      {/* Security Info */}
      <div className="px-5 mb-6">
        <div className="blue-card p-5 animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-[#1A1A1A] mb-2">أمان البيانات</h3>
              <p className="text-sm text-[#666666] leading-relaxed font-medium">
                جميع بياناتك محفوظة بأمان تام ومشفرة. نحن نحترم خصوصيتك ولا نشارك معلوماتك مع أي طرف ثالث.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}