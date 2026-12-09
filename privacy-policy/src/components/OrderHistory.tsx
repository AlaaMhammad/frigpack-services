import { useState, useMemo } from 'react';
import { Calendar, Clock, ChevronRight, Filter, X, Activity, Stethoscope, UserPlus, AlertCircle, ClipboardCheck, MapPin, CheckCircle2, RotateCcw } from 'lucide-react';
import { Order } from '../App';
import logo from 'figma:asset/9ca67a1c4eb723ee087bc3a0de1fa7fb75857dca.png';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'general-appointment':
        return <Stethoscope className="w-6 h-6" strokeWidth={1.5} />;
      case 'specialist-appointment':
        return <UserPlus className="w-6 h-6" strokeWidth={1.5} />;
      case 'admin-consultation':
        return <ClipboardCheck className="w-6 h-6" strokeWidth={1.5} />;
      case 'emergency-service':
        return <AlertCircle className="w-6 h-6" strokeWidth={1.5} />;
      case 'periodic-checkup':
        return <Activity className="w-6 h-6" strokeWidth={1.5} />;
      default:
        return <Stethoscope className="w-6 h-6" strokeWidth={1.5} />;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'general-appointment':
        return 'موعد طبي عام';
      case 'specialist-appointment':
        return 'موعد تخصصي';
      case 'admin-consultation':
        return 'استشارة إدارية';
      case 'emergency-service':
        return 'خدمات الطوارئ';
      case 'periodic-checkup':
        return 'فحص دوري شامل';
      default:
        return 'موعد طبي عام';
    }
  };

  const getServiceBg = (serviceType: string) => {
    switch (serviceType) {
      case 'general-appointment':
        return 'bg-[#E8F5E9]';
      case 'specialist-appointment':
        return 'bg-[#E3F2FD]';
      case 'admin-consultation':
        return 'bg-[#E8F5E9]';
      case 'emergency-service':
        return 'bg-[#FEE2E2]';
      case 'periodic-checkup':
        return 'bg-[#E3F2FD]';
      default:
        return 'bg-[#E8F5E9]';
    }
  };

  const getServiceColor = (serviceType: string) => {
    switch (serviceType) {
      case 'general-appointment':
        return 'text-[#28A745]';
      case 'specialist-appointment':
        return 'text-[#0057B7]';
      case 'admin-consultation':
        return 'text-[#28A745]';
      case 'emergency-service':
        return 'text-[#DC3545]';
      case 'periodic-checkup':
        return 'text-[#0057B7]';
      default:
        return 'text-[#28A745]';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { 
          label: 'قيد الانتظار', 
          color: 'bg-[#FFF4E6] text-[#FF8C00] border border-[#FFE4CC]'
        };
      case 'in-progress':
        return { 
          label: 'جاري التنفيذ', 
          color: 'bg-[#E3F2FD] text-[#0057B7] border border-[#BBDEFB]'
        };
      case 'completed':
        return { 
          label: 'مكتمل', 
          color: 'bg-[#E8F5E9] text-[#28A745] border border-[#C8E6C9]'
        };
      case 'cancelled':
        return { 
          label: 'ملغي', 
          color: 'bg-[#FEE2E2] text-[#DC3545] border border-[#FECACA]'
        };
      default:
        return { 
          label: 'غير معروف', 
          color: 'bg-[#F5F5F5] text-[#666666] border border-[#E0E0E0]'
        };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Header */}
      <div style={{ padding: 'var(--padding-global)' }} className="pt-8 pb-4">
        <div className="animate-fade-in-up">
          <h1 className="text-[#1A1A1A] mb-2" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '32px', letterSpacing: '-0.02em' }}>
            مواعيدي
          </h1>
          <p className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '15px', lineHeight: '1.6' }}>
            جميع مواعيدك الطبية والإدارية
          </p>
        </div>
      </div>

      {/* Orders List */}
      <div style={{ padding: 'var(--padding-global)' }}>
        {orders.length === 0 ? (
          <div 
            className="bg-white border border-[#E3F2FD] p-12 text-center animate-scale-in"
            style={{ 
              borderRadius: '24px',
              boxShadow: '0 8px 32px rgba(0, 87, 183, 0.08)'
            }}
          >
            <div className="w-20 h-20 rounded-[24px] bg-[#E3F2FD] flex items-center justify-center mx-auto mb-6">
              <img src={logo} alt="FRIGPACK SERVICES" className="w-14 h-14 object-contain" />
            </div>
            <h3 className="text-[#1A1A1A] mb-2" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '20px' }}>
              لا توجد مواعيد
            </h3>
            <p className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '15px', lineHeight: '1.6' }}>
              ابدأ بحجز موعدك الأول الآن
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedOrders.map((order, index) => {
              const statusInfo = getStatusInfo(order.status);
              
              return (
                <div
                  key={order.id}
                  className="bg-white border border-[#E3F2FD] p-6 animate-fade-in-up"
                  style={{ 
                    borderRadius: '24px',
                    boxShadow: '0 8px 32px rgba(0, 87, 183, 0.08)',
                    animationDelay: `${index * 0.05}s`
                  }}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-5">
                    <div 
                      className={`flex-shrink-0 w-14 h-14 rounded-[18px] ${getServiceBg(order.serviceType)} flex items-center justify-center border border-white`}
                      style={{ boxShadow: '0 4px 16px rgba(0, 87, 183, 0.08)' }}
                    >
                      <div className={getServiceColor(order.serviceType)}>
                        {getServiceIcon(order.serviceType)}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-[#1A1A1A]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '18px' }}>
                          {getServiceName(order.serviceType)}
                        </h3>
                        <span className={`px-3 py-1.5 rounded-[12px] ${statusInfo.color}`} style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '12px' }}>
                          {statusInfo.label}
                        </span>
                      </div>
                      <p className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px', lineHeight: '1.6' }}>
                        {order.details}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-[1px] bg-[#E3F2FD] mb-5"></div>

                  {/* Details */}
                  <div className="space-y-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-4 h-4 text-[#0057B7]" strokeWidth={1.5} />
                      </div>
                      <span className="text-[#1A1A1A]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>
                        {new Date(order.date).toLocaleDateString('ar-SA', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric',
                          numberingSystem: 'latn'
                        })}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4 text-[#0057B7]" strokeWidth={1.5} />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#1A1A1A]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>{order.time}</span>
                        <span className="text-[#999999]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>•</span>
                        <span className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>{order.tourDuration}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-[#0057B7]" strokeWidth={1.5} />
                      </div>
                      <span className="text-[#1A1A1A]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px', lineHeight: '1.6' }}>
                        {order.address}
                      </span>
                    </div>
                  </div>

                  {/* Special Requests */}
                  {order.specialRequests && (
                    <>
                      <div className="h-[1px] bg-[#E3F2FD] mb-4"></div>
                      <div className="flex items-start gap-3 mb-5">
                        <div className="w-8 h-8 rounded-[12px] bg-[#E8F5E9] flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-[#28A745]" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1">
                          <p className="text-[#999999] mb-1" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '12px' }}>ملاحظات</p>
                          <p className="text-[#1A1A1A]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px', lineHeight: '1.6' }}>
                            {order.specialRequests}
                          </p>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Divider */}
                  <div className="h-[1px] bg-[#E3F2FD] mb-4"></div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#999999] mb-1" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '12px' }}>المبلغ الإجمالي</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-[#28A745]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '24px' }}>
                          {order.price}
                        </span>
                        <span className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                          ريال
                        </span>
                      </div>
                    </div>
                    
                    {order.status === 'completed' && (
                      <button
                        onClick={() => onReorder(order)}
                        className="bg-[#0057B7] hover:bg-[#004494] text-white transition-all duration-200"
                        style={{ 
                          fontFamily: 'IBM Plex Sans Arabic, sans-serif',
                          fontWeight: 600,
                          fontSize: '14px',
                          padding: '12px 24px',
                          borderRadius: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          boxShadow: '0 4px 16px rgba(0, 87, 183, 0.2)'
                        }}
                      >
                        <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                        <span>إعادة الحجز</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Summary */}
        {orders.length > 0 && (
          <div 
            className="mt-8 bg-white border border-[#E3F2FD] p-6 animate-fade-in-up"
            style={{ 
              borderRadius: '24px',
              boxShadow: '0 8px 32px rgba(0, 87, 183, 0.08)',
              animationDelay: '0.3s'
            }}
          >
            <h3 className="text-[#1A1A1A] mb-6" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '18px' }}>
              ملخص المواعيد
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-5 rounded-[20px] bg-[#E8F5E9] border border-[#C8E6C9]">
                <div className="w-12 h-12 rounded-[16px] bg-white border border-[#C8E6C9] flex items-center justify-center mx-auto mb-3" style={{ boxShadow: '0 4px 12px rgba(40, 167, 69, 0.12)' }}>
                  <CheckCircle2 className="w-6 h-6 text-[#28A745]" strokeWidth={1.5} />
                </div>
                <p className="text-[#1A1A1A] mb-1" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '32px' }}>
                  {orders.filter(o => o.status === 'completed').length}
                </p>
                <p className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>مكتملة</p>
              </div>
              <div className="text-center p-5 rounded-[20px] bg-[#E3F2FD] border border-[#BBDEFB]">
                <div className="w-12 h-12 rounded-[16px] bg-white border border-[#BBDEFB] flex items-center justify-center mx-auto mb-3" style={{ boxShadow: '0 4px 12px rgba(0, 87, 183, 0.12)' }}>
                  <Activity className="w-6 h-6 text-[#0057B7]" strokeWidth={1.5} />
                </div>
                <p className="text-[#1A1A1A] mb-1" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '32px' }}>
                  {orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length}
                </p>
                <p className="text-[#666666]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '14px' }}>نشطة</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}