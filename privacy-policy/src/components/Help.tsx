import { ChevronRight, Mail, Globe } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز موعد طبي؟',
      answer: 'يمكنك حجز الموعد بسهولة عن طريق اختيار نوع الموعد من الصفحة الرئيسية، ثم تعبئة معلومات الحجز واختيار الموعد المناسب. سيتم تأكيد الموعد فوراً.'
    },
    {
      question: 'ما هي مدة انتظار الموعد؟',
      answer: 'تعتمد المدة على نوع الموعد والتخصص. عادة ما يتم تحديد مواعيد الأطباء العامين خلال 1-3 أيام، بينما المواعيد التخصصية قد تستغرق أسبوعاً.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'نقبل الدفع نقداً أو بالبطاقة في العيادة. جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل الموعد؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الموعد قبل 24 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'هل تقبلون التأمين الطبي؟',
      answer: 'نعم، نتعامل مع معظم شركات التأمين الطبي. يرجى التأكد من تغطية شركة التأمين الخاصة بك قبل الموعد.'
    },
    {
      question: 'ما الذي يجب إحضاره للموعد؟',
      answer: 'يرجى إحضار بطاقة الهوية، بطاقة التأمين (إن وجدت)، وجميع التقارير والفحوصات الطبية السابقة المتعلقة بحالتك.'
    }
  ];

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
            المساعدة والدعم
          </h1>
          <p className="text-[#666666] text-base font-medium">
            نحن هنا للمساعدة
          </p>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="px-5 pt-6">
        <div className="corporate-card p-6 mb-6 animate-fade-in-up">
          <h2 className="text-base font-bold text-[#1A1A1A] mb-4">
            تواصل معنا
          </h2>

          <div className="space-y-4">
            <a
              href="tel:+966501234567"
              className="flex items-start gap-3 p-4 rounded-[14px] bg-[#E3F2FD] hover:bg-[#BBDEFB] transition-all"
            >
              <div className="flex-1">
                <p className="text-xs text-[#666666] font-medium mb-1">اتصل بنا</p>
                <p className="text-sm text-[#1A1A1A] font-bold" dir="ltr">+966 50 123 4567</p>
              </div>
            </a>

            <a
              href="mailto:info@frigpackservices.site"
              className="flex items-start gap-3 p-4 rounded-[14px] bg-[#E3F2FD] hover:bg-[#BBDEFB] transition-all"
            >
              <Mail className="w-5 h-5 text-[#0057B7] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <div className="flex-1">
                <p className="text-xs text-[#666666] font-medium mb-1">البريد الإلكتروني</p>
                <p className="text-sm text-[#1A1A1A] font-bold" dir="ltr">info@frigpackservices.site</p>
              </div>
            </a>

            <a
              href="https://frigpackservices.site"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-[14px] bg-[#E3F2FD] hover:bg-[#BBDEFB] transition-all"
            >
              <Globe className="w-5 h-5 text-[#0057B7] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <div className="flex-1">
                <p className="text-xs text-[#666666] font-medium mb-1">الموقع الإلكتروني</p>
                <p className="text-sm text-[#1A1A1A] font-bold" dir="ltr">frigpackservices.site</p>
              </div>
            </a>

            <div className="flex items-start gap-3 p-4 rounded-[14px] bg-[#E8F5E9]">
              <div className="flex-1">
                <p className="text-xs text-[#666666] font-medium mb-1">ساعات العمل</p>
                <p className="text-sm text-[#1A1A1A] font-bold">السبت - الخميس: 8 ص - 8 م</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="corporate-card p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
          <h2 className="text-base font-bold text-[#1A1A1A] mb-4">
            الأسئلة الشائعة
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-[#E3F2FD] rounded-[14px] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#F8FAFC] transition-colors"
                >
                  <span className="text-right text-sm text-[#1A1A1A] font-bold">{faq.question}</span>
                  <ChevronRight 
                    className={`w-4 h-4 text-[#0057B7] transform transition-transform flex-shrink-0 mr-2 ${
                      openFaq === index ? 'rotate-90' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-4 pt-0 text-xs text-[#666666] leading-relaxed font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="blue-card p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-base font-bold text-[#1A1A1A] mb-3">FRIGPACK SERVICES</h3>
          <p className="text-xs text-[#666666] leading-relaxed mb-3 font-medium">
            نحن متخصصون في تقديم خدمات طبية وإدارية احترافية بأعلى معايير الجودة. فريقنا من المحترفين جاهز لخدمتك.
          </p>
          <ul className="space-y-1.5 text-xs text-[#666666] font-medium">
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>خدمات طبية احترافية عالية الجودة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>أطباء متخصصون ومعتمدون</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>أسعار تنافسية ومناسبة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}