import React from 'react';
import { TrendingUp, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';

const FraudStats: React.FC = () => {
  return (
    <div className="bg-slate-900 py-12 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-2">إحصائيات الرصد والتحليل</h2>
          <p className="text-slate-400">تحليلات مباشرة لحالات الغش التي تم رصدها عبر المنصة خلال هذا الشهر</p>
        </div>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-400 text-sm font-medium">إجمالي البلاغات</h3>
              <Activity className="text-teal-500 w-5 h-5" />
            </div>
            <p className="text-3xl font-bold text-white">1,248</p>
            <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +12% عن الشهر الماضي
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-400 text-sm font-medium">حالات عالية الخطورة</h3>
              <AlertTriangle className="text-red-500 w-5 h-5" />
            </div>
            <p className="text-3xl font-bold text-white">156</p>
            <p className="text-xs text-red-400 mt-2">تتطلب تدخلاً فورياً</p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-400 text-sm font-medium">منتجات تم التحقق منها</h3>
              <CheckCircle2 className="text-blue-500 w-5 h-5" />
            </div>
            <p className="text-3xl font-bold text-white">45,302</p>
            <p className="text-xs text-slate-400 mt-2">عملية مسح ناجحة</p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-400 text-sm font-medium">دقة الذكاء الاصطناعي</h3>
              <TrendingUp className="text-purple-500 w-5 h-5" />
            </div>
            <p className="text-3xl font-bold text-white">98.5%</p>
            <p className="text-xs text-slate-400 mt-2">معدل دقة التحليل</p>
          </div>
        </div>

        {/* Distribution Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-white font-bold mb-6">توزيع حالات الغش حسب القطاع</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">المنتجات الغذائية</span>
                  <span className="text-teal-400 font-bold">45%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2.5">
                  <div className="bg-teal-500 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">الأدوية والمستحضرات</span>
                  <span className="text-blue-400 font-bold">30%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2.5">
                  <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '30%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">الأسمدة والمبيدات</span>
                  <span className="text-amber-400 font-bold">25%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2.5">
                  <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-white font-bold mb-6">أحدث التنبيهات المرصودة</h3>
            <div className="space-y-4">
              {[
                { label: 'تم رصد شحنة أسمدة يوريا مقلدة في الدلتا', time: 'منذ ساعتين', color: 'bg-amber-500' },
                { label: 'تحذير من منتج "زيت نباتي" بعلامة تجارية مزورة', time: 'منذ 4 ساعات', color: 'bg-red-500' },
                { label: 'اكتشاف أدوية مخزنة بشكل سيء في أحد المستودعات', time: 'منذ 6 ساعات', color: 'bg-blue-500' },
              ].map((alert, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-slate-700/50 rounded-lg">
                  <span className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${alert.color}`}></span>
                  <div>
                    <p className="text-slate-200 text-sm">{alert.label}</p>
                    <span className="text-xs text-slate-500">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FraudStats;