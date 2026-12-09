import { RouterProvider } from 'react-router';
import { router } from './routes';
import logo from 'figma:asset/9ca67a1c4eb723ee087bc3a0de1fa7fb75857dca.png';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  // تحديث عنوان الصفحة
  document.title = 'FRIGPACK SERVICES - حجز المواعيد الطبية والإدارية';
  
  // إزالة الأيقونات القديمة
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  // إضافة الأيقونة الجديدة
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = logo;
  document.head.appendChild(link);
}

export default function App() {
  return <RouterProvider router={router} />;
}