import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#0057B7]/10 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-[24px] max-w-sm w-full p-8 animate-scale-in border border-[#E3F2FD]" style={{ boxShadow: '0 8px 32px rgba(0, 87, 183, 0.12)' }}>
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-[#FEE2E2] rounded-[16px] p-4">
            <AlertTriangle className="w-12 h-12 text-[#DC3545]" strokeWidth={1.5} />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[#1A1A1A] text-center mb-3" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 700, fontSize: '22px' }}>
          تحذير: حذف الحساب
        </h2>

        {/* Message */}
        <p className="text-[#666666] text-center mb-6 leading-relaxed" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 500, fontSize: '15px' }}>
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box */}
        <div className="bg-[#FEF2F2] rounded-[16px] p-4 mb-6 border border-[#FEE2E2]">
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#DC3545]" strokeWidth={1.5} />
            <p className="text-sm text-[#DC3545]" style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600 }}>
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-white hover:bg-[#E3F2FD] text-[#0057B7] rounded-[16px] py-3.5 transition-all duration-200 border border-[#0057B7]"
            style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px' }}
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-[#DC3545] hover:bg-[#C82333] text-white rounded-[16px] py-3.5 transition-all duration-200 flex items-center justify-center gap-2"
            style={{ fontFamily: 'IBM Plex Sans Arabic, sans-serif', fontWeight: 600, fontSize: '15px', boxShadow: '0 4px 16px rgba(220, 53, 69, 0.2)' }}
          >
            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
            <span>حذف الحساب</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </div>
  );
}