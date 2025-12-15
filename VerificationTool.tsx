import React, { useState, useRef, useEffect } from 'react';
import { Search, Check, XCircle, Loader2, ScanBarcode, Camera, X } from 'lucide-react';
import { VerificationResult } from '../types';

const VerificationTool: React.FC = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  
  // Camera state
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const verifyProduct = (codeToVerify: string) => {
    setLoading(true);
    setResult(null);
    setCode(codeToVerify);

    // Mock API call simulation
    setTimeout(() => {
      const isFake = codeToVerify.endsWith('000'); // Mock logic: codes ending in 000 are fake
      
      if (isFake) {
        setResult({
          isValid: false,
          message: 'تحذير: هذا الكود غير مسجل في قاعدة البيانات الرسمية، قد يكون المنتج مقلداً.',
        });
      } else {
        setResult({
          isValid: true,
          productName: 'دواء باراسيتامول 500 ملغ',
          manufacturer: 'شركة الدواء الوطنية',
          message: 'المنتج أصلي ومسجل بشكل نظامي.',
        });
      }
      setLoading(false);
    }, 1500);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    verifyProduct(code);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      streamRef.current = stream;
      setIsCameraOpen(true);
      
      // Allow the modal to render before attaching stream
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);

    } catch (err) {
      console.error("Camera access error:", err);
      alert("عذراً، لا يمكن الوصول للكاميرا. يرجى التأكد من منح الصلاحيات اللازمة.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  // Simulate scanning process
  useEffect(() => {
    let scanTimer: ReturnType<typeof setTimeout>;
    
    if (isCameraOpen) {
      // Simulate finding a barcode after 2-3 seconds
      scanTimer = setTimeout(() => {
        // Generate a random valid or invalid code for demonstration
        // 70% chance of valid code, 30% chance of invalid (ends in 000)
        const isValidDemo = Math.random() > 0.3;
        const randomPrefix = Math.floor(Math.random() * 900000) + 100000;
        const demoCode = isValidDemo ? `${randomPrefix}123` : `${randomPrefix}000`;
        
        stopCamera();
        verifyProduct(demoCode);
      }, 2500);
    }

    return () => {
      if (scanTimer) clearTimeout(scanTimer);
    };
  }, [isCameraOpen]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="relative bg-teal-800 px-6 py-10 text-center overflow-hidden">
          {/* Background Image Overlay */}
          <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80" 
               className="w-full h-full object-cover opacity-10 mix-blend-overlay"
               alt="Digital Pattern"
             />
             <div className="absolute inset-0 bg-teal-900/30" />
          </div>
          
          <div className="relative z-10">
            <div className="mx-auto w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-4 border border-white/20">
              <ScanBarcode className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">التحقق من المنتج</h2>
            <p className="text-teal-100 mt-2 max-w-md mx-auto">أدخل رقم الباركود أو استخدم الكاميرا لمسح الكود والتأكد من أصالة المنتج فوراً.</p>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <form onSubmit={handleVerify} className="relative">
            <label htmlFor="code" className="block text-sm font-medium text-slate-700 mb-2">
              رقم الباركود / الرقم التسلسلي
            </label>
            <div className="relative flex items-center gap-2">
              <div className="relative flex-grow">
                <input
                  type="text"
                  id="code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="مثال: 123456789"
                  className="block w-full rounded-lg border-slate-300 bg-slate-50 border p-4 ps-4 pe-12 text-slate-900 focus:border-teal-500 focus:ring-teal-500 text-lg transition-all"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <ScanBarcode className="w-6 h-6" />
                </div>
              </div>
              
              <button
                type="button"
                onClick={startCamera}
                className="flex-shrink-0 bg-slate-100 hover:bg-slate-200 text-slate-700 p-4 rounded-lg border border-slate-300 transition-colors group"
                title="مسح الكود بالكاميرا"
              >
                <Camera className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </button>
            </div>
            
            <button
              type="submit"
              disabled={loading || !code}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  جاري التحقق...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  تحقق الآن
                </>
              )}
            </button>
          </form>

          {result && (
            <div className={`mt-8 p-6 rounded-lg border ${result.isValid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} animate-fade-in`}>
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 p-2 rounded-full ${result.isValid ? 'bg-green-100' : 'bg-red-100'}`}>
                  {result.isValid ? (
                    <Check className={`w-6 h-6 ${result.isValid ? 'text-green-600' : 'text-red-600'}`} />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${result.isValid ? 'text-green-800' : 'text-red-800'}`}>
                    {result.isValid ? 'المنتج موثوق' : 'تنبيه: منتج مشبوه'}
                  </h3>
                  <p className={`mt-1 text-sm ${result.isValid ? 'text-green-700' : 'text-red-700'}`}>
                    {result.message}
                  </p>
                  
                  {result.isValid && (
                    <div className="mt-4 pt-4 border-t border-green-200 grid grid-cols-2 gap-4">
                      <div>
                        <span className="block text-xs text-green-600 uppercase">اسم المنتج</span>
                        <span className="font-medium text-green-900">{result.productName}</span>
                      </div>
                      <div>
                        <span className="block text-xs text-green-600 uppercase">الشركة المصنعة</span>
                        <span className="font-medium text-green-900">{result.manufacturer}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Camera Overlay */}
      {isCameraOpen && (
        <div className="fixed inset-0 z-[60] bg-black bg-opacity-90 flex flex-col items-center justify-center animate-fade-in">
          <div className="relative w-full max-w-lg h-3/4 bg-black rounded-lg overflow-hidden flex flex-col shadow-2xl">
            
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-10 p-4 flex justify-between items-center bg-gradient-to-b from-black/70 to-transparent">
              <span className="text-white font-medium">امسح الباركود</span>
              <button 
                onClick={stopCamera}
                className="text-white bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video Feed */}
            <video 
              ref={videoRef}
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />

            {/* Scanning Overlay UI */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 border-2 border-teal-500/50 rounded-lg relative overflow-hidden bg-white/5 backdrop-blur-[2px]">
                {/* Corners */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-teal-500 rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-teal-500 rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-teal-500 rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-teal-500 rounded-br-lg"></div>
                
                {/* Laser Animation */}
                <div className="absolute left-0 right-0 h-0.5 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-[scan_2s_ease-in-out_infinite] top-0"></div>
              </div>
            </div>
            
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <p className="text-white/80 text-sm bg-black/50 inline-block px-4 py-2 rounded-full backdrop-blur-sm">
                وجّه الكاميرا نحو الباركود
              </p>
            </div>
          </div>
          
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes scan {
              0% { top: 10%; opacity: 0; }
              10% { opacity: 1; }
              90% { opacity: 1; }
              100% { top: 90%; opacity: 0; }
            }
          `}} />
        </div>
      )}
    </div>
  );
};

export default VerificationTool;