import { ChevronRight } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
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
            سياسة الخصوصية
          </h1>
          <p className="text-[#666666] text-base font-medium">
            كيف نحمي بياناتك
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-6">
        <div className="corporate-card p-6 mb-6 animate-fade-in-up">
          <div className="mb-6">
            <h2 className="text-base font-bold text-[#1A1A1A] mb-3">
              التزامنا بخصوصيتك
            </h2>
            <p className="text-sm text-[#666666] leading-relaxed font-medium">
              في FRIGPACK SERVICES، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">المعلومات التي نجمعها</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نقوم بجمع المعلومات التالية:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الحجز: تفاصيل المواعيد، التخصصات، العناوين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الاستخدام: كيفية استخدامك للتطبيق</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="divider-corporate"></div>

            {/* Section 2 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">كيف نستخدم معلوماتك</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نستخدم معلوماتك للأغراض التالية:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تقديم الخدمات الطبية والإدارية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إدارة وتأكيد المواعيد</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواصل معك بخصوص خدماتنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تحسين جودة خدماتنا</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="divider-corporate"></div>

            {/* Section 3 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">حماية معلوماتك</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نتخذ تدابير أمنية صارمة لحماية بياناتك:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تشفير البيانات أثناء النقل والتخزين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>خوادم آمنة محمية بجدران نارية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول المحدود للبيانات للموظفين المصرح لهم فقط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مراجعة وتحديث إجراءات الأمان بشكل منتظم</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="divider-corporate"></div>

            {/* Section 4 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">حقوقك</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>لديك الحق في:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول إلى بياناتك الشخصية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصحيح أو تحديث معلوماتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>طلب حذف حسابك وبياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الاعتراض على معالجة بياناتك</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="divider-corporate"></div>

            {/* Section 5 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">مشاركة المعلومات</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مع موافقتك الصريحة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لتلبية متطلبات قانونية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#0057B7] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لحماية حقوقنا وممتلكاتنا</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="blue-card p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
          <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">
            التواصل معنا
          </h2>
          <p className="text-sm text-[#666666] mb-4 font-medium" style={{ lineHeight: '1.8' }}>
            إذا كان لديك أي استفسار أو ملاحظات حول سياسة الخصوصية، يمكنك التواصل معنا عبر:
          </p>
          <div className="space-y-2 text-xs text-[#666666] font-medium">
            <p dir="ltr">info@frigpackservices.site</p>
            <p dir="ltr">https://frigpackservices.site</p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mb-6">
          <p className="text-xs text-[#999999] font-medium">آخر تحديث: 28 فبراير 2026</p>
        </div>
      </div>
    </div>
  );
}