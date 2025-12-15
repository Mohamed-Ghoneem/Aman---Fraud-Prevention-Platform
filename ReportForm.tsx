import React, { useState } from 'react';
import { Upload, Send, AlertCircle, FileText, Loader2, Sparkles, Gauge } from 'lucide-react';
import { ReportCategory } from '../types';
import { analyzeReportDescription } from '../services/geminiService';

const ReportForm: React.FC = () => {
  const [category, setCategory] = useState<ReportCategory>(ReportCategory.FOOD);
  const [productName, setProductName] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [riskLevel, setRiskLevel] = useState<'low' | 'medium' | 'high' | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!description) return;
    setIsAnalyzing(true);
    const feedback = await analyzeReportDescription(description, category);
    
    // Simple mock logic to determine risk level based on keywords from AI (in a real app, AI should return JSON)
    let detectedRisk: 'low' | 'medium' | 'high' = 'medium';
    if (feedback.includes('خطير') || feedback.includes('فوراً') || feedback.includes('سام')) {
      detectedRisk = 'high';
    } else if (feedback.includes('طبيعي') || feedback.includes('آمن')) {
      detectedRisk = 'low';
    }

    setRiskLevel(detectedRisk);
    setAiFeedback(feedback);
    setIsAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset form logic would go here
    }, 2000);
  };

  if (submitSuccess) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-teal-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Send className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">تم استلام البلاغ بنجاح</h2>
          <p className="text-slate-600">شكراً لمساهمتك في حماية المجتمع. سيقوم فريق الرقابة بمراجعة البلاغ واتخاذ الإجراءات اللازمة.</p>
          <button 
            onClick={() => setSubmitSuccess(false)}
            className="mt-8 px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            تقديم بلاغ جديد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-slate-800">إبلاغ عن حالة غش</h2>
        <p className="mt-2 text-slate-600">ساعدنا في رصد المخالفات. بياناتك ستعامل بسرية تامة.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Decorative Header Image */}
        <div className="h-32 relative bg-slate-100">
           <img 
             src="https://images.unsplash.com/photo-1588600878108-578307a3cc9d?auto=format&fit=crop&q=80" 
             className="w-full h-full object-cover opacity-90"
             alt="Report Header"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
             <div className="flex items-center gap-2 text-white/90">
               <AlertCircle className="w-5 h-5" />
               <span className="font-medium">بوابة الشكاوى الموحدة</span>
             </div>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">تصنيف المنتج</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ReportCategory)}
                className="w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:ring-teal-500 focus:border-teal-500"
              >
                {Object.values(ReportCategory).map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">اسم المنتج (إن وجد)</label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:ring-teal-500 focus:border-teal-500"
                placeholder="مثال: حليب مجفف علامة..."
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">موقع المتجر / المستودع</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:ring-teal-500 focus:border-teal-500"
              placeholder="المدينة، الحي، اسم المتجر..."
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-slate-700">وصف المشكلة</label>
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!description || isAnalyzing}
                className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50 transition-colors"
              >
                <Sparkles className="w-3 h-3" />
                {isAnalyzing ? 'جاري التحليل...' : 'تحليل ذكي للوصف'}
              </button>
            </div>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:ring-teal-500 focus:border-teal-500"
              placeholder="صف مظهر المنتج، الرائحة، أو أي علامات تثير الشك..."
            />
            {aiFeedback && (
              <div className="mt-4 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden animate-fade-in">
                 <div className="p-4 bg-purple-50 border-b border-purple-100 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    <span className="font-bold text-purple-900">نتائج التحليل الذكي</span>
                 </div>
                 <div className="p-4">
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-600">احتمالية الغش / الخطورة:</span>
                        <span className={`text-sm font-bold ${
                          riskLevel === 'high' ? 'text-red-600' : riskLevel === 'medium' ? 'text-amber-600' : 'text-green-600'
                        }`}>
                          {riskLevel === 'high' ? 'عالية جداً' : riskLevel === 'medium' ? 'متوسطة' : 'منخفضة'}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all duration-1000 ${
                            riskLevel === 'high' ? 'bg-red-500 w-[90%]' : riskLevel === 'medium' ? 'bg-amber-500 w-[50%]' : 'bg-green-500 w-[15%]'
                          }`}
                        ></div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {aiFeedback}
                    </p>
                 </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">صورة المنتج (اختياري)</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-slate-400" />
                <div className="flex text-sm text-slate-600">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-teal-600 hover:text-teal-500 focus-within:outline-none"
                  >
                    <span>رفع ملف</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                  </label>
                  <p className="ps-1">أو اسحب وأفلت</p>
                </div>
                <p className="text-xs text-slate-500">PNG, JPG, GIF حتى 10MB</p>
                {imageFile && (
                  <p className="text-sm text-green-600 font-medium mt-2">تم اختيار: {imageFile.name}</p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-yellow-800">
              تنبيه: تقديم بلاغات كاذبة قد يعرضك للمساءلة القانونية. يرجى التأكد من دقة المعلومات المقدمة.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all flex justify-center items-center gap-2"
          >
            {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : <Send className="w-5 h-5" />}
            {isSubmitting ? 'جاري الإرسال...' : 'إرسال البلاغ'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportForm;