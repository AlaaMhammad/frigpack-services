import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/876dc4cdcfac393aef9eb2fd9ccd1431ae40b526.png";
import step2Image from "figma:asset/c5094fb4d5894d08b8908987ae68e6c55e1be80c.png";
import step3Image from "figma:asset/e916d1344d6c45dadef1edd41d925cad99192e74.png";
import logoImage from "figma:asset/e9f2c0fed200646ca6cfa21bbbe99c1934d57031.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" (أيقونة المستخدم الزرقاء في أقصى اليسار من شريط التنقل السفلي) للوصول إلى صفحة حسابك ومعلوماتك الشخصية.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'قم بالتمرير للأسفل في صفحة الإعدادات حتى تجد خيار "حذف الحساب" باللون الوردي مع أيقونة سلة المهملات.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'بعد الضغط على زر "حذف الحساب"، ستظهر نافذة تحذير تطلب منك تأكيد القرار. اقرأ الرسالة التحذيرية بعناية التي توضح أن العملية نهائية وسيتم حذف جميع بياناتك ومواعيدك وطلباتك بشكل دائم. اضغط على زر "تأكيد الحذف" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 50%, #90caf9 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 25%, #1976d2 50%, #42a5f5 75%, #64b5f6 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="bg-white rounded-3xl w-72 h-72 mx-auto mb-6 flex items-center justify-center shadow-2xl p-8">
            <img
              src={logoImage} 
              alt="FRIGPACK SERVICES Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">FRIGPACK SERVICES</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffebee, #fce4ec)', borderRight: '4px solid #d32f2f' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c62828' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#b71c1c' }}>تحذير هام</h3>
            <p style={{ color: '#c62828' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك الشخصية، مواعيدك، طلباتك، سجل الخدمات، ومعلومات الاتصال الخاصة بك بشكل نهائي من FRIGPACK SERVICES ولن تتمكن من استرجاعها.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #1565c0, #1976d2, #42a5f5)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #1565c0, #42a5f5)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#1976d2' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)' }}>
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#1976d2' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}