import { useState, useEffect } from 'react';
import { Home, Calendar, ClipboardList } from 'lucide-react';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { LoginScreen } from './components/LoginScreen';
import { SignUp } from './components/SignUp';
import { ForgotPassword } from './components/ForgotPassword';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import logo from 'figma:asset/9ca67a1c4eb723ee087bc3a0de1fa7fb75857dca.png';

export type ServiceType = 'general-appointment' | 'specialist-appointment' | 'admin-consultation' | 'emergency-service' | 'periodic-checkup';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  pickupLocation?: string;
  specialRequests?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'general-appointment',
    date: '2026-03-05',
    time: '10:00',
    address: 'مستشفى النور، حي النرجس، الرياض',
    status: 'pending',
    price: 150,
    details: 'موعد طبي عام - فحص دوري',
    numberOfPeople: 1,
    tourDuration: '30 دقيقة',
    pickupLocation: 'حي النرجس',
    specialRequests: 'فحص شامل'
  },
  {
    id: '2',
    serviceType: 'specialist-appointment',
    date: '2026-03-02',
    time: '09:00',
    address: 'عيادة القلب، طريق الملك فهد، جدة',
    status: 'completed',
    price: 300,
    details: 'موعد مع أخصائي قلب',
    numberOfPeople: 1,
    tourDuration: '45 دقيقة',
    pickupLocation: 'طريق الملك فهد'
  },
  {
    id: '3',
    serviceType: 'admin-consultation',
    date: '2026-03-08',
    time: '11:00',
    address: 'مكتب الاستشارات، حي الملقا، الرياض',
    status: 'pending',
    price: 200,
    details: 'استشارة إدارية - تنظيم المواعيد',
    numberOfPeople: 1,
    tourDuration: '60 دقيقة',
    pickupLocation: 'حي الملقا',
    specialRequests: 'استشارة شاملة'
  },
  {
    id: '4',
    serviceType: 'emergency-service',
    date: '2026-02-28',
    time: '22:00',
    address: 'قسم الطوارئ، مستشفى الملك فيصل، الرياض',
    status: 'completed',
    price: 500,
    details: 'خدمة طوارئ - حالة عاجلة',
    numberOfPeople: 1,
    tourDuration: '2 ساعة',
    pickupLocation: 'قسم الطوارئ'
  },
  {
    id: '5',
    serviceType: 'periodic-checkup',
    date: '2026-03-10',
    time: '10:30',
    address: 'مركز الفحص الدوري، الخبر',
    status: 'in-progress',
    price: 250,
    details: 'فحص دوري شامل',
    numberOfPeople: 1,
    tourDuration: '90 دقيقة',
    pickupLocation: 'مركز الفحص',
    specialRequests: 'فحص دم شامل'
  },
  {
    id: '6',
    serviceType: 'general-appointment',
    date: '2026-02-25',
    time: '15:00',
    address: 'عيادة الأسرة، حي الفيحاء، الدمام',
    status: 'completed',
    price: 150,
    details: 'موعد طبي عام للعائلة',
    numberOfPeople: 3,
    tourDuration: '45 دقيقة',
    pickupLocation: 'حي الفيحاء'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@frigpackservices.com';

export function AppContainer() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Corporate Top Navigation */}
      <nav className="glass-light sticky top-0 z-10 border-b border-[#E3F2FD]">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover border border-[#E3F2FD]"
              />
            )}
            <div>
              <p className="text-sm font-bold text-[#1A1A1A]">{user?.name}</p>
              <p className="text-xs text-[#666666] font-medium">مرحباً بك</p>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#0057B7] flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Solid White Bottom Navigation with Blue Top Border */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-white border-t-2 border-[#0057B7]">
        <div className="max-w-md mx-auto px-5 py-3">
          <div className="flex justify-around items-center">
            {/* Home */}
            <button
              onClick={() => setCurrentScreen('home')}
              className={`flex-1 py-3 transition-all ${
                currentScreen === 'home' ? '' : ''
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <Home 
                  className={`w-6 h-6 ${
                    currentScreen === 'home' ? 'text-[#0057B7]' : 'text-[#999999]'
                  }`}
                  strokeWidth={1.5}
                />
                <span 
                  className={`text-xs font-bold ${
                    currentScreen === 'home' ? 'text-[#0057B7]' : 'text-[#999999]'
                  }`}
                >
                  الرئيسية
                </span>
              </div>
            </button>

            {/* Service */}
            <button
              onClick={() => setCurrentScreen('service')}
              className={`flex-1 py-3 transition-all ${
                currentScreen === 'service' || currentScreen === 'order' ? '' : ''
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <ClipboardList 
                  className={`w-6 h-6 ${
                    currentScreen === 'service' || currentScreen === 'order' ? 'text-[#0057B7]' : 'text-[#999999]'
                  }`}
                  strokeWidth={1.5}
                />
                <span 
                  className={`text-xs font-bold ${
                    currentScreen === 'service' || currentScreen === 'order' ? 'text-[#0057B7]' : 'text-[#999999]'
                  }`}
                >
                  حجوزاتي
                </span>
              </div>
            </button>

            {/* History */}
            <button
              onClick={() => setCurrentScreen('history')}
              className={`flex-1 py-3 transition-all ${
                currentScreen === 'history' ? '' : ''
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <Calendar 
                  className={`w-6 h-6 ${
                    currentScreen === 'history' ? 'text-[#28A745]' : 'text-[#999999]'
                  }`}
                  strokeWidth={1.5}
                />
                <span 
                  className={`text-xs font-bold ${
                    currentScreen === 'history' ? 'text-[#28A745]' : 'text-[#999999]'
                  }`}
                >
                  المعاملات
                </span>
              </div>
            </button>

            {/* Profile */}
            <button
              onClick={() => setCurrentScreen('profile')}
              className={`flex-1 py-3 transition-all ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? '' : ''
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                {user && (
                  <img 
                    src={user.photoURL} 
                    alt={user.name}
                    className={`w-7 h-7 rounded-full object-cover transition-all ${
                      currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' 
                        ? 'ring-2 ring-[#0057B7]' 
                        : 'opacity-60'
                    }`}
                  />
                )}
                <span 
                  className={`text-xs font-bold ${
                    currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? 'text-[#0057B7]' : 'text-[#999999]'
                  }`}
                >
                  الحساب
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
