import React from 'react';
import { Wheat, Pill, Apple, AlertOctagon, AlertTriangle, Tag, Package, Thermometer, Eye, FileWarning } from 'lucide-react';

const InfoSection: React.FC = () => {
  // بيانات المقالات الرئيسية
  const articles = [
    {
      title: "كيف تكتشف الأسمدة المغشوشة؟",
      icon: <Wheat className="w-6 h-6 text-amber-600" />,
      color: "bg-amber-50",
      image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=800",
      content: "ابحث عن تكتلات غير طبيعية، تأكد من وجود رقم الترخيص الزراعي على العبوة، وتحقق من تاريخ الإنتاج. الأسمدة الأصلية تكون حبيباتها متجانسة."
    },
    {
      title: "علامات الدواء المقلد",
      icon: <Pill className="w-6 h-6 text-blue-600" />,
      color: "bg-blue-50",
      image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800",
      content: "اختلاف في درجة لون العلبة، أخطاء إملائية في النشرة الداخلية، عدم وجود ختم الوكيل المعتمد، أو اختلاف في ملمس الحبوب."
    },
    {
      title: "السلامة الغذائية",
      icon: <Apple className="w-6 h-6 text-red-600" />,
      color: "bg-red-50",
      image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&q=80&w=800",
      content: "تجنب الأطعمة المعلبة المنتفخة أو التي بها صدمات قوية. تأكد من أن ملصق المكونات باللغة العربية واضح ومطابق للمواصفات."
    },
  ];

  // بيانات العلامات التحذيرية
  const warningSigns = [
    {
      title: "السعر المنخفض بشكل مريب",
      desc: "إذا كان سعر المنتج أقل بكثير من سعر السوق المعتاد دون سبب واضح (مثل العروض الرسمية)، فهذا مؤشر قوي على أنه مغشوش.",
      icon: <Tag className="w-5 h-5 text-red-600" />
    },
    {
      title: "رداءة التغليف والطباعة",
      desc: "المنتجات الأصلية تهتم بجودة الطباعة. ابحث عن الألوان الباهتة، الأخطاء الإملائية، أو العبوات غير محكمة الإغلاق.",
      icon: <Package className="w-5 h-5 text-red-600" />
    },
    {
      title: "اختلاف الخواص الطبيعية",
      desc: "تغير في اللون، الرائحة، الملمس، أو الطعم عن المعتاد. وجود شوائب أو ترسبات غير مألوفة.",
      icon: <Eye className="w-5 h-5 text-red-600" />
    },
    {
      title: "ظروف تخزين سيئة",
      desc: "عرض الأدوية أو الأغذية تحت أشعة الشمس المباشرة أو في درجات حرارة عالية يخالف معايير السلامة حتى لو كان المنتج أصلياً.",
      icon: <Thermometer className="w-5 h-5 text-red-600" />
    },
    {
      title: "غياب البيانات الأساسية",
      desc: "عدم وجود تاريخ الإنتاج والانتهاء، اسم المصنع، بلد المنشأ، أو رقم التشغيلة (Batch Number) بوضوح.",
      icon: <FileWarning className="w-5 h-5 text-red-600" />
    }
  ];

  // بيانات الأمثلة التفصيلية مع الصور
  const fraudExamples = [
    {
      category: "الأغذية والمشروبات",
      image: "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?auto=format&fit=crop&q=80&w=800",
      items: [
        "خلط زيت الزيتون بزيوت نباتية رخيصة وصبغات خضراء.",
        "حقن الدجاج بالمياه لزيادة وزنه قبل التجميد.",
        "إضافة نشارة الخشب الناعمة أو الدقيق الملون إلى البهارات.",
        "بيع عسل النحل المغذى على السكر كأنه عسل جبلي طبيعي.",
        "تغيير تواريخ الصلاحية على المعلبات المنتهية."
      ],
      style: "border-t-4 border-red-500"
    },
    {
      category: "الأدوية والمستحضرات",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800",
      items: [
        "أقراص لا تحتوي على مادة فعالة (نشا أو سكر فقط).",
        "تعديل تاريخ الصلاحية لأدوية منتهية الصلاحية.",
        "تقليد شكل العلبة الخارجية لأدوية غالية الثمن.",
        "بيع أدوية مجهولة المصدر عبر الإنترنت دون رقابة.",
        "استخدام عبوات زجاجية رديئة تحتوي على شوائب."
      ],
      style: "border-t-4 border-blue-500"
    },
    {
      category: "الأسمدة والمبيدات",
      image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&q=80&w=800",
      items: [
        "خلط سماد اليوريا بملح الطعام أو الحجر الجيري المطحون.",
        "بيع مبيدات زراعية مخففة جداً بالماء مما يفقدها فاعليتها.",
        "استخدام شكائر (أكياس) لشركات كبرى وتعبئتها بمواد مجهولة.",
        "أسمدة سائلة مغشوشة بألوان صناعية لا تحتوي على NPK.",
        "نقص الوزن الفعلي للعبوة عن الوزن المكتوب عليها."
      ],
      style: "border-t-4 border-amber-500"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header Section */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">دليلك للسلامة</h2>
        <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
          المعرفة هي خط الدفاع الأول. تعلم كيف تحمي نفسك وعائلتك من المنتجات المقلدة.
        </p>
      </div>

      {/* Main Pillars Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {articles.map((article, idx) => (
          <div key={idx} className="relative group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1 overflow-hidden flex flex-col">
            <div className="h-48 w-full overflow-hidden">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-6 ${article.color}`}>
                {article.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {article.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {article.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Warning Signs Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-red-100 overflow-hidden">
        <div className="bg-red-600 p-6 flex items-center gap-3">
          <AlertTriangle className="w-8 h-8 text-white" />
          <h3 className="text-2xl font-bold text-white">علامات تحذيرية عامة</h3>
        </div>
        <div className="p-8">
          <p className="text-slate-600 mb-6 text-lg">
            إذا لاحظت أياً من العلامات التالية على المنتج، فتوقف فوراً عن استخدامه وقم بالإبلاغ عنه:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {warningSigns.map((sign, idx) => (
              <div key={idx} className="flex gap-4 p-4 rounded-lg bg-red-50/50 border border-red-100 hover:bg-red-50 transition-colors">
                <div className="flex-shrink-0 mt-1">{sign.icon}</div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">{sign.title}</h4>
                  <p className="text-sm text-slate-600 leading-snug">{sign.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Examples Section with Images */}
      <div>
        <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center flex items-center justify-center gap-2">
          <FileWarning className="w-6 h-6 text-teal-600" />
          أمثلة شائعة لأساليب الغش
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fraudExamples.map((ex, idx) => (
            <div key={idx} className={`bg-white rounded-xl shadow-lg overflow-hidden flex flex-col ${ex.style}`}>
              <div className="h-48 overflow-hidden">
                <img 
                  src={ex.image} 
                  alt={ex.category} 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1">
                <h4 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">
                  {ex.category}
                </h4>
                <ul className="space-y-3">
                  {ex.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2 text-slate-600 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-teal-900 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        
        <div className="relative z-10 mb-6 md:mb-0 md:pe-8 text-center md:text-right">
          <h3 className="text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
            <AlertOctagon className="w-8 h-8 text-teal-400" />
             هل صادفت إحدى هذه الحالات؟
          </h3>
          <p className="mt-2 text-teal-100 text-lg">
            لا تكن سلبياً. بلاغ واحد منك قد ينقذ حياة شخص آخر.
          </p>
        </div>
        <button className="relative z-10 whitespace-nowrap inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-teal-900 bg-white hover:bg-teal-50 shadow-lg transition-transform hover:scale-105">
          أبلغ عن مخالفة الآن
        </button>
      </div>
    </div>
  );
};

export default InfoSection;