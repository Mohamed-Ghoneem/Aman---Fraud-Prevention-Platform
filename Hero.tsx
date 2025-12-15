import React from 'react';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface HeroProps {
  onNavigate: (tab: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative bg-teal-900 overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-20"
          src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80"
          alt="Laboratory Background"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900 to-teal-800 mix-blend-multiply" />
      </div>
      
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6 drop-shadow-lg">
          معاً لغذاء ودواء آمن
        </h1>
        <p className="mt-6 text-xl text-teal-50 max-w-3xl drop-shadow-md">
          منصة "أمان" هي بوابتك الأولى للتحقق من سلامة المنتجات الغذائية، الأدوية، والأسمدة الزراعية.
          نستخدم أحدث تقنيات الذكاء الاصطناعي لحمايتك وحماية عائلتك من الغش التجاري.
        </p>
        
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => onNavigate('verify')}
            className="flex items-center gap-2 px-8 py-3 border border-transparent text-base font-medium rounded-full text-teal-900 bg-white hover:bg-teal-50 md:py-4 md:text-lg md:px-10 shadow-lg transition-transform hover:scale-105"
          >
            <CheckCircle className="w-5 h-5" />
            تحقق من منتج
          </button>
          <button
            onClick={() => onNavigate('report')}
            className="flex items-center gap-2 px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-teal-600 hover:bg-teal-500 bg-opacity-80 backdrop-blur-sm border-white/20 md:py-4 md:text-lg md:px-10 shadow-lg transition-transform hover:scale-105"
          >
            <AlertTriangle className="w-5 h-5" />
            بلغ عن مخالفة
          </button>
        </div>
      </div>

      {/* Stats / Features Strip */}
      <div className="bg-teal-900/60 backdrop-filter backdrop-blur-md border-t border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div className="flex flex-col items-center group">
              <div className="p-3 bg-white/10 rounded-full mb-3 group-hover:bg-white/20 transition-colors">
                <CheckCircle className="w-8 h-8 text-teal-300" />
              </div>
              <h3 className="text-lg font-bold">تحقق فوري</h3>
              <p className="text-sm text-teal-200 mt-1">تأكد من صلاحية الباركود والسيريال نمبر</p>
            </div>
            <div className="flex flex-col items-center group">
              <div className="p-3 bg-white/10 rounded-full mb-3 group-hover:bg-white/20 transition-colors">
                <AlertTriangle className="w-8 h-8 text-yellow-300" />
              </div>
              <h3 className="text-lg font-bold">حماية المجتمع</h3>
              <p className="text-sm text-teal-200 mt-1">ساهم في الإبلاغ عن المنتجات المغشوشة</p>
            </div>
            <div className="flex flex-col items-center group">
              <div className="p-3 bg-white/10 rounded-full mb-3 group-hover:bg-white/20 transition-colors">
                <Info className="w-8 h-8 text-blue-300" />
              </div>
              <h3 className="text-lg font-bold">دليل شامل</h3>
              <p className="text-sm text-teal-200 mt-1">تعرف على معايير الجودة والسلامة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;