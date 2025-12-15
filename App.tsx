import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VerificationTool from './components/VerificationTool';
import ReportForm from './components/ReportForm';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import FraudStats from './components/FraudStats';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'verify':
        return (
          <div className="min-h-screen bg-slate-50 animate-fade-in">
            <VerificationTool />
          </div>
        );
      case 'report':
        return (
          <div className="min-h-screen bg-slate-50 animate-fade-in">
            <ReportForm />
          </div>
        );
      case 'education':
        return (
          <div className="min-h-screen bg-slate-50 animate-fade-in">
            <InfoSection />
          </div>
        );
      case 'home':
      default:
        return (
          <div className="animate-fade-in">
            <Hero onNavigate={setActiveTab} />
            <FraudStats />
            <div id="features" className="py-12">
              <InfoSection />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-50 text-right">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer />
      <ChatAssistant />
    </div>
  );
};

export default App;