import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Stethoscope, UserRoundCog, Briefcase, AlertCircle, Activity, Minus, Plus, Calendar, Clock, FileText, Check, ChevronRight, MapPin } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'general-appointment' ? 'موعد طبي عام' : 
    serviceType === 'specialist-appointment' ? 'موعد تخصصي' : 
    serviceType === 'admin-consultation' ? 'استشارة إدارية' :
    serviceType === 'emergency-service' ? 'خدمات الطوارئ' :
    'فحص دوري شامل';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'general-appointment':
        return <Stethoscope className="w-8 h-8 text-[#0057B7]" strokeWidth={1.5} />;
      case 'specialist-appointment':
        return <UserRoundCog className="w-8 h-8 text-[#0057B7]" strokeWidth={1.5} />;
      case 'admin-consultation':
        return <Briefcase className="w-8 h-8 text-[#28A745]" strokeWidth={1.5} />;
      case 'emergency-service':
        return <AlertCircle className="w-8 h-8 text-[#DC3545]" strokeWidth={1.5} />;
      case 'periodic-checkup':
        return <Activity className="w-8 h-8 text-[#0057B7]" strokeWidth={1.5} />;
    }
  };

  const durations = 
    serviceType === 'general-appointment' ? ['30 دقيقة', '45 دقيقة', 'ساعة'] :
    serviceType === 'specialist-appointment' ? ['45 دقيقة', 'ساعة', '90 دقيقة'] :
    serviceType === 'admin-consultation' ? ['ساعة', 'ساعة ونصف', 'ساعتان'] :
    serviceType === 'emergency-service' ? ['ساعة', 'ساعتان', '3 ساعات'] :
    ['ساعة', '90 دقيقة', 'ساعتان'];

  const basePrice = 
    serviceType === 'general-appointment' ? 100 :
    serviceType === 'specialist-appointment' ? 250 :
    serviceType === 'admin-consultation' ? 150 :
    serviceType === 'emergency-service' ? 400 :
    200;

  useEffect(() => {
    let price = basePrice;
    
    if (formData.numberOfPeople > 1) {
      price += (formData.numberOfPeople - 1) * 80;
    }
    
    const durationMultiplier = 
      formData.duration === durations[1] ? 1.3 : 
      formData.duration === durations[2] ? 1.6 : 
      1;
    
    price = price * durationMultiplier;
    
    const finalPrice = price * 1.15;
    
    setFormData(prev => ({ ...prev, price: Math.round(finalPrice) }));
  }, [formData.numberOfPeople, formData.duration, serviceType]);

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.duration !== '' && formData.numberOfPeople > 0;
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.address !== '' && formData.pickupLocation !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleSubmit = () => {
    if (isStepValid(1) && isStepValid(2) && isStepValid(3)) {
      onSubmit({
        serviceType,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        price: formData.price,
        details: formData.details || `${serviceName}`,
        numberOfPeople: formData.numberOfPeople,
        tourDuration: formData.duration,
        pickupLocation: formData.pickupLocation,
        specialRequests: formData.notes
      });
    }
  };

  return (
    <div className="min-h-screen bg-white pb-24" dir="rtl">
      {/* Header */}
      <div className="relative h-[200px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0057B7] to-[#003d82]"></div>
        <div className="absolute inset-0" style={{ opacity: 0.1, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        
        <div className="relative h-full max-w-md mx-auto px-5 flex flex-col justify-between py-6">
          <button
            onClick={onCancel}
            className="text-white/90 hover:text-white flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-sm font-bold">رجوع</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/95 rounded-[20px] flex items-center justify-center" style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)' }}>
              {getServiceIcon()}
            </div>
            <div>
              <h1 className="text-white text-2xl font-bold mb-1">{serviceName}</h1>
              <p className="text-white/90 text-sm font-medium">حجز موعد جديد</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex-1">
                <div className={`h-1.5 rounded-full transition-all duration-300 ${
                  step <= currentStep ? 'bg-white' : 'bg-white/20'
                }`}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-white/90 font-medium">
            <span>التفاصيل</span>
            <span>الموعد</span>
            <span>الموقع</span>
            <span>تأكيد</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-md mx-auto px-5 -mt-6">
        <div className="corporate-card p-6 animate-scale-in">
          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                  </div>
                  تفاصيل الموعد
                </h2>

                {/* Duration Selection */}
                <div className="mb-5">
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-3">مدة المعد المتوقعة</label>
                  <div className="grid grid-cols-3 gap-3">
                    {durations.map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        onClick={() => setFormData({ ...formData, duration })}
                        className={`p-3 rounded-[14px] border-2 transition-all text-sm font-bold ${
                          formData.duration === duration
                            ? 'border-[#0057B7] bg-[#E3F2FD] text-[#0057B7]'
                            : 'border-[#E3F2FD] text-[#666666] hover:border-[#0057B7] hover:text-[#0057B7]'
                        }`}
                      >
                        {duration}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Number of People */}
                <div className="mb-5">
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-3">عدد الأشخاص</label>
                  <div className="flex items-center gap-4 justify-center bg-[#F8FAFB] rounded-[16px] p-5">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                      className="w-12 h-12 bg-white rounded-[14px] flex items-center justify-center hover:bg-[#E3F2FD] transition-colors border border-[#E3F2FD]"
                    >
                      <Minus className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                    </button>
                    <div className="text-center">
                      <div className="text-4xl text-[#0057B7] font-bold">{formData.numberOfPeople}</div>
                      <div className="text-xs text-[#666666] font-medium mt-1">شخص</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.min(5, formData.numberOfPeople + 1) })}
                      className="w-12 h-12 bg-white rounded-[14px] flex items-center justify-center hover:bg-[#E3F2FD] transition-colors border border-[#E3F2FD]"
                    >
                      <Plus className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-2">وصف الحالة (اختياري)</label>
                  <textarea
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full p-4 border-2 border-[#E3F2FD] rounded-[14px] focus:outline-none focus:border-[#0057B7] transition-colors resize-none text-[#1A1A1A] font-medium"
                    rows={3}
                    placeholder="وصف موجز للحالة أو الأعراض..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
                <div className="w-8 h-8 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                </div>
                اختيار الموعد
              </h2>

              {/* Date Input */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">التاريخ</label>
                <div className="relative">
                  <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#666666] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pr-12 pl-4 py-3.5 border-2 border-[#E3F2FD] rounded-[14px] focus:outline-none focus:border-[#0057B7] transition-colors text-[#1A1A1A] font-medium"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Time Input */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">الوقت</label>
                <div className="relative">
                  <Clock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#666666] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pr-12 pl-4 py-3.5 border-2 border-[#E3F2FD] rounded-[14px] focus:outline-none focus:border-[#0057B7] transition-colors text-[#1A1A1A] font-medium"
                  />
                </div>
              </div>

              <div className="bg-[#E3F2FD] rounded-[14px] p-4 border border-[#0057B7]/20">
                <p className="text-sm text-[#0057B7] text-center font-medium flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4" strokeWidth={1.5} />
                  يُنصح بالحجز قبل 24 ساعة على الأقل
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
                <div className="w-8 h-8 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                </div>
                معلومات الموقع
              </h2>

              {/* Address Input */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">العنوان الكامل</label>
                <div className="relative">
                  <MapPin className="absolute right-4 top-4 text-[#666666] w-5 h-5" strokeWidth={1.5} />
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pr-12 pl-4 py-3.5 border-2 border-[#E3F2FD] rounded-[14px] focus:outline-none focus:border-[#0057B7] transition-colors resize-none text-[#1A1A1A] font-medium"
                    rows={3}
                    placeholder="اسم المستشفى/العيادة، المدينة، الحي، الشارع..."
                  />
                </div>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">اسم المستشفى/العيادة</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-[#E3F2FD] rounded-[14px] focus:outline-none focus:border-[#0057B7] transition-colors text-[#1A1A1A] font-medium"
                  placeholder="مثال: مستشفى النور، عيادة الأسرة..."
                />
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">ملاحظات خاصة (اختياري)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-[#E3F2FD] rounded-[14px] focus:outline-none focus:border-[#0057B7] transition-colors resize-none text-[#1A1A1A] font-medium"
                  rows={3}
                  placeholder="أي معلومات إضافية..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-4" style={{ boxShadow: '0 4px 16px rgba(40, 167, 69, 0.15)' }}>
                  <Check className="w-10 h-10 text-[#28A745]" strokeWidth={1.5} />
                </div>
                <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">تأكيد الحجز</h2>
                <p className="text-[#666666] text-sm font-medium">يرجى مراجعة التفاصيل قبل التأكيد</p>
              </div>

              <div className="space-y-0 bg-[#F8FAFB] rounded-[16px] p-5 border border-[#E3F2FD]">
                <div className="flex items-center justify-between py-3 border-b border-[#E3F2FD]">
                  <span className="text-[#666666] font-medium">نوع الموعد:</span>
                  <span className="text-[#0057B7] font-bold">{serviceName}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#E3F2FD]">
                  <span className="text-[#666666] font-medium">ا��تاريخ:</span>
                  <span className="text-[#1A1A1A] font-bold">{formData.date}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#E3F2FD]">
                  <span className="text-[#666666] font-medium">الوقت:</span>
                  <span className="text-[#1A1A1A] font-bold">{formData.time}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#E3F2FD]">
                  <span className="text-[#666666] font-medium">المدة:</span>
                  <span className="text-[#1A1A1A] font-bold">{formData.duration}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#E3F2FD]">
                  <span className="text-[#666666] font-medium">عدد الأشخاص:</span>
                  <span className="text-[#1A1A1A] font-bold">{formData.numberOfPeople}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-[#666666] font-medium">الموقع:</span>
                  <span className="text-[#1A1A1A] font-bold text-sm text-left">{formData.pickupLocation}</span>
                </div>
              </div>

              <div className="bg-[#E8F5E9] rounded-[16px] p-5 border border-[#28A745]/20">
                <div className="flex items-center justify-between">
                  <span className="text-[#28A745] font-bold">الإجمالي (شامل الضريبة):</span>
                  <span className="text-3xl text-[#28A745] font-bold">{formData.price} ر.س</span>
                </div>
              </div>

              <div className="bg-[#FFF4E6] border border-[#FFB020]/20 rounded-[16px] p-4">
                <p className="text-sm text-[#8B6914] text-center font-medium flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" strokeWidth={1.5} />
                  الدفع نقداً أو بطاقة في المستشفى/العيادة
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-[#F8FAFB] text-[#666666] py-3.5 rounded-[14px] hover:bg-[#E3F2FD] hover:text-[#0057B7] transition-all font-bold border border-[#E3F2FD]"
              >
                السابق
              </button>
            )}
            {currentStep < 4 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                className={`flex-1 py-3.5 rounded-[14px] transition-all font-bold ${
                  isStepValid(currentStep)
                    ? 'bg-[#0057B7] text-white hover:bg-[#004494]'
                    : 'bg-[#F8FAFB] text-[#CCCCCC] cursor-not-allowed border border-[#E3F2FD]'
                }`}
                style={isStepValid(currentStep) ? { boxShadow: '0 4px 16px rgba(0, 87, 183, 0.2)' } : {}}
              >
                التالي
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-[#28A745] text-white py-3.5 rounded-[14px] hover:bg-[#1e7e34] transition-all font-bold"
                style={{ boxShadow: '0 4px 16px rgba(40, 167, 69, 0.2)' }}
              >
                تأكيد الحجز
              </button>
            )}
          </div>
        </div>

        {/* Price Preview */}
        {currentStep < 4 && (
          <div className="mt-4 bg-[#E8F5E9] rounded-[16px] p-5 flex items-center justify-between border border-[#28A745]/20">
            <span className="text-[#28A745] font-bold">التكلفة المتوقعة:</span>
            <span className="text-3xl text-[#28A745] font-bold">{formData.price} ر.س</span>
          </div>
        )}
      </div>
    </div>
  );
}