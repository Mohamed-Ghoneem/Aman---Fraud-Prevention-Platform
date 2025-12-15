# منصة أمان - Aman Platform

منصة متخصصة للكشف عن الغش في الأغذية والأدوية والأسمدة باستخدام الذكاء الاصطناعي.

## كيفية التشغيل على جهازك (Local Development)

هذا المشروع مبني باستخدام React و TypeScript و Vite.

### المتطلبات
- Node.js (الإصدار 16 أو أحدث)
- npm أو yarn

### خطوات التثبيت وتشغيل المشروع

1. **تحميل الملفات:**
   - قم بتحميل المشروع وفك الضغط.

2. **تثبيت المكتبات:**
   افتح موجه الأوامر (Terminal) داخل مجلد المشروع واكتب:
   ```bash
   npm install
   ```

3. **إعداد مفاتيح API:**
   - قم بإنشاء ملف `.env` في المجلد الرئيسي.
   - أضف مفتاح Gemini API الخاص بك:
   ```env
   VITE_API_KEY=your_api_key_here
   ```

4. **تشغيل المشروع:**
   ```bash
   npm run dev
   ```

5. **فتح المتصفح:**
   - سيظهر لك رابط (غالباً `http://localhost:5173`)، افتحه في المتصفح.

## التقنيات المستخدمة
- React 18
- TypeScript
- Tailwind CSS (Styling)
- Google Gemini API (AI Analysis)
- Lucide React (Icons)
