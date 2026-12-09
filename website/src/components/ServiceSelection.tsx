import { ServiceType } from '../App';
import { Clock, CheckCircle, CreditCard, XCircle, ChevronLeft } from 'lucide-react';
import doctorsImage from 'figma:asset/e6e09100a9cef2bdc746ca74c3551275c4974153.png';
import surgeryImage from 'figma:asset/21bd257cd5ea2541c6bfe85074a0cf32d5944484.png';
import xrayImage from 'figma:asset/58fef680df07add716fdcf37d6ad26060b9fae4c.png';
import adminImage from 'figma:asset/25175b83cf2a891db00971c9c211241b873105fa.png';
import invoiceImage from 'figma:asset/7c83fbb4e07d7d16bfc8d3eb2e4002f36a2224b0.png';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'general-appointment' as ServiceType,
      image: doctorsImage,
      name: 'موعد طبي عام',
      description: 'موعد مع طبيب عام للكشف والاستشارة',
      details: 'كشف طبي عام، استشارة، وصف علاج، فحص أولي',
      price: '100',
      color: '#0057B7'
    },
    {
      id: 'specialist-appointment' as ServiceType,
      image: surgeryImage,
      name: 'موعد تخصصي',
      description: 'موعد مع طبيب متخصص',
      details: 'قلب، عظام، جلدية، عيون، أنف وأذن وحنجرة، أسنان',
      price: '250',
      color: '#28A745'
    },
    {
      id: 'admin-consultation' as ServiceType,
      image: adminImage,
      name: 'استشارة إدارية',
      description: 'استشارة إدارية متخصصة',
      details: 'تنظيم مواعيد، إدارة ملفات طبية، استشارات إدارية',
      price: '150',
      color: '#0057B7'
    },
    {
      id: 'periodic-checkup' as ServiceType,
      image: xrayImage,
      name: 'فحص دوري شامل',
      description: 'فحص طبي دوري شامل',
      details: 'فحص دم شامل، قياس ضغط، سكر، كوليسترول، وظائف الكلى والكبد',
      price: '200',
      color: '#28A745'
    },
    {
      id: 'emergency-service' as ServiceType,
      image: invoiceImage,
      name: 'خدمات الطوارئ',
      description: 'خدمات طبية عاجلة متاحة على مدار الساعة',
      details: 'استجابة سريعة، متاح 24/7، رعاية فورية، تدخل عاجل',
      price: '400',
      color: '#DC3545'
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Header Section */}
      <div className="px-5 pt-8 pb-6 border-b border-[#E3F2FD]">
        <div className="animate-fade-in-up">
          <h1 className="text-[2rem] font-bold text-[#1A1A1A] mb-2" style={{ letterSpacing: '-0.02em' }}>
            اختر نوع الموعد
          </h1>
          <p className="text-[#666666] text-base font-medium">
            خدمات طبية وإدارية متكاملة
          </p>
        </div>
      </div>

      {/* Services List with Images */}
      <div className="px-5 pt-6 space-y-4">
        {services.map((service, index) => {
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="w-full corporate-card overflow-hidden text-right group animate-fade-in-up h-[180px]"
              style={{ 
                animationDelay: `${index * 0.05}s`
              }}
            >
              <div className="flex items-stretch h-full gap-0">
                {/* Image - Full Height */}
                <div className="flex-shrink-0 w-32 h-full overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                
                {/* Content */}
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold text-[#1A1A1A]">
                        {service.name}
                      </h3>
                      <div className="status-badge-blue flex-shrink-0 mr-2">
                        <span className="text-[#0057B7] text-sm">{service.price} ر.س</span>
                      </div>
                    </div>
                    <p className="text-sm text-[#666666] mb-2 font-medium leading-relaxed">
                      {service.description}
                    </p>
                    <p className="text-xs text-[#999999] font-medium leading-relaxed line-clamp-2">
                      {service.details}
                    </p>
                  </div>
                  
                  {/* Arrow Button */}
                  <div className="flex items-center gap-2 text-[#0057B7] group-hover:text-[#004494] transition-colors">
                    <span className="text-sm font-bold">احجز الآن</span>
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Info Section */}
      <div className="px-5 mt-8">
        <div 
          className="corporate-card p-6 animate-fade-in-up"
          style={{ 
            animationDelay: '0.3s'
          }}
        >
          <h3 className="text-xl font-bold text-[#1A1A1A] mb-6">
            معلومات مهمة
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-[#0057B7]" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-[#1A1A1A] mb-1">
                  الأسعار شاملة
                </p>
                <p className="text-sm text-[#666666] font-medium">
                  الفحص والاستشارة الطبية
                </p>
              </div>
            </div>
            
            <div className="divider-corporate"></div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#E3F2FD] flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#0057B7]" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-[#1A1A1A] mb-1">
                  تأكيد فوري
                </p>
                <p className="text-sm text-[#666666] font-medium">
                  تأكيد الموعد خلال دقائق
                </p>
              </div>
            </div>
            
            <div className="divider-corporate"></div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#E8F5E9] flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-[#28A745]" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-[#1A1A1A] mb-1">
                  طرق دفع متعددة
                </p>
                <p className="text-sm text-[#666666] font-medium">
                  نقداً أو بطاقة في العيادة
                </p>
              </div>
            </div>
            
            <div className="divider-corporate"></div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-[14px] bg-[#FFF3CD] flex items-center justify-center">
                <XCircle className="w-6 h-6 text-[#856404]" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-[#1A1A1A] mb-1">
                  إلغاء مرن
                </p>
                <p className="text-sm text-[#666666] font-medium">
                  إمكانية الإلغاء قبل 24 ساعة
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}