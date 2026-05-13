import React, { useState, useEffect } from 'react';
import PricingDashboard from './PricingDashboard';

const App: React.FC = () => {
  const [language, setLanguage] = useState<'en' | 'ar'>('ar');

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'ar' : 'en'));
  };

  useEffect(() => {
    if (language === 'ar') {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
      document.body.classList.add('font-cairo');
    } else {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      document.body.classList.remove('font-cairo');
    }
  }, [language]);

  return (
    <PricingDashboard language={language} onToggleLanguage={toggleLanguage} />
  );
};

export default App;
