import React from 'react';
import { Github, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="text-2xl font-bold text-white tracking-tight">أمان</span>
            <p className="mt-4 text-sm text-slate-400">
              منصة رائدة لمكافحة الغش التجاري باستخدام الذكاء الاصطناعي.
              نعمل على حماية المستهلك وضمان سلامة الغذاء والدواء.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100 tracking-wider uppercase mb-4">روابط سريعة</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-base hover:text-white transition-colors">عن المنصة</a></li>
              <li><a href="#" className="text-base hover:text-white transition-colors">سياسة الخصوصية</a></li>
              <li><a href="#" className="text-base hover:text-white transition-colors">اتصل بنا</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100 tracking-wider uppercase mb-4">تواصل معنا</h3>
            <div className="flex space-x-6 space-x-reverse">
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">GitHub</span>
                <Github className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center">
          <p className="text-base text-slate-400">
            &copy; {new Date().getFullYear()} منصة أمان. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;