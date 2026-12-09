import { Calendar, Clock, FileText, TrendingUp, MapPin, ChevronLeft } from 'lucide-react';
import { Order } from '../App';
import hospitalLobby from 'figma:asset/44c61296d20e4e3da7a671cf539171960e8b3bea.png';
import clinicImage from 'figma:asset/24b6fa60255daf7cc77a8c07c2692d8732a97e2a.png';
import officeImage from 'figma:asset/6bdf1bf0de117c04f005ec44f09b5b1fa0fb67e0.png';
import profileImage from 'figma:asset/89e0f2c80d30da48af9394efc6ec95205993d790.png';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const nextAppointment = pendingOrders[0];

  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Clean Header */}
      <div className="px-5 pt-8 pb-6 border-b border-[#E3F2FD]">
        <div className="flex items-center gap-4 animate-fade-in-up">
          <img 
            src={profileImage} 
            alt="عمر جابر"
            className="w-16 h-16 rounded-full object-cover border-2 border-[#E3F2FD]"
            style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.1)' }}
          />
          <div className="flex-1">
            <h1 className="text-[2rem] font-bold text-[#1A1A1A] mb-1" style={{ letterSpacing: '-0.02em' }}>
              مرحباً عمر جابر
            </h1>
            <p className="text-[#666666] text-base font-medium">
              خدمات طبية وإدارية متكاملة
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section - Hospital Lobby */}
      <div className="px-5 pt-6 mb-6">
        <div className="squircle-large animate-scale-in overflow-hidden border border-[#E3F2FD]">
          <div className="relative h-[280px]">
            <img 
              src={hospitalLobby} 
              alt="مستشفى حديث"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0057B7]/80 via-[#0057B7]/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h2 className="text-white text-2xl font-bold mb-2">
                مرحباً بك
              </h2>
              <p className="text-white/90 text-base font-medium">
                حجز مواعيد طبية وإدارية
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Dashboard Section */}
      {nextAppointment && (
        <div className="px-5 mb-6">
          <div className="blue-card p-5 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#1A1A1A]">
                موعدك القادم
              </h3>
              <div className="status-badge-blue">
                <div className="w-2 h-2 rounded-full bg-[#0057B7]"></div>
                <span>نشط</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#666666] font-medium mb-1">التاريخ</p>
                  <p className="text-base text-[#1A1A1A] font-bold">
                    {new Date(nextAppointment.date).toLocaleDateString('ar-SA', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
              
              <div className="divider-corporate"></div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#666666] font-medium mb-1">الوقت</p>
                  <p className="text-base text-[#1A1A1A] font-bold">{nextAppointment.time}</p>
                </div>
              </div>
              
              <div className="divider-corporate"></div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#0057B7]" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#666666] font-medium mb-1">الموقع</p>
                  <p className="text-base text-[#1A1A1A] font-bold">{nextAppointment.address}</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={onViewHistory}
              className="w-full mt-5 py-3 rounded-[16px] bg-[#E3F2FD] text-[#0057B7] font-bold text-sm hover:bg-[#0057B7] hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <span>عرض جميع المواعيد</span>
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {/* Document Status Progress */}
      {orders.length > 0 && (
        <div className="px-5 mb-6">
          <div className="green-card p-5 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#E8F5E9] flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#28A745]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1A1A1A]">
                    حالة المعاملات
                  </h3>
                  <p className="text-sm text-[#666666] font-medium">
                    {orders.filter(o => o.status === 'completed').length} من {orders.length} مكتملة
                  </p>
                </div>
              </div>
              <div className="status-badge-green">
                <TrendingUp className="w-4 h-4" strokeWidth={1.5} />
                <span>{Math.round((orders.filter(o => o.status === 'completed').length / orders.length) * 100)}%</span>
              </div>
            </div>
            
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${(orders.filter(o => o.status === 'completed').length / orders.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Primary Categories - Image-Driven */}
      <div className="px-5 mb-6">
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">
          الخدمات الرئيسية
        </h3>
        
        <div className="space-y-4">
          {/* Medical Appointments */}
          <button 
            onClick={onSelectService}
            className="w-full image-card-corporate h-[220px] group animate-scale-in"
            style={{ animationDelay: '0.2s' }}
          >
            <img 
              src={clinicImage} 
              alt="المواعيد الطبية"
              className="w-full h-full object-cover"
            />
            <div className="glass-overlay-blue">
              <div className="w-full">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-white text-2xl font-bold mb-2">
                      المواعيد الطبية
                    </h4>
                    <p className="text-white/90 text-base font-medium">
                      احجز موعدك مع أفضل الأطباء المتخصصين
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <ChevronLeft className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </button>

          {/* Administrative Tasks */}
          <button 
            onClick={onSelectService}
            className="w-full image-card-corporate h-[220px] group animate-scale-in"
            style={{ animationDelay: '0.25s' }}
          >
            <img 
              src={officeImage} 
              alt="المعاملات الإدارية"
              className="w-full h-full object-cover"
            />
            <div className="glass-overlay-green">
              <div className="w-full">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-white text-2xl font-bold mb-2">
                      المعاملات الإدارية
                    </h4>
                    <p className="text-white/90 text-base font-medium">
                      إدارة مستنداتك ومعاملاتك بكل سهولة
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <ChevronLeft className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-5 mb-6">
        <div className="corporate-card p-5 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">
            إحصائيات سريعة
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-[16px] bg-[#E3F2FD]">
              <p className="text-3xl font-bold text-[#0057B7] mb-1">
                {orders.filter(o => o.status === 'completed').length}
              </p>
              <p className="text-sm text-[#666666] font-medium">
                مواعيد مكتملة
              </p>
            </div>
            
            <div className="text-center p-4 rounded-[16px] bg-[#E8F5E9]">
              <p className="text-3xl font-bold text-[#28A745] mb-1">
                {pendingOrders.length}
              </p>
              <p className="text-sm text-[#666666] font-medium">
                مواعيد قادمة
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}