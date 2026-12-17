import React, { createContext, useContext, useState } from 'react';

const translations = {
  English: {
    home: 'Home',
    ai: 'AI Assistant',
    appointments: 'Appointments',
    health: 'Health',
    profile: 'Profile',
    checkSymptoms: 'Check Your Symptoms',
    bookAppointment: 'Book Appointment',
    medicalRecords: 'Medical Records',
    healthMonitoring: 'Health Monitoring',
    emergency: 'Emergency Assistance'
  },
  'اردو': {
    home: 'ہوم',
    ai: 'AI اسسٹنٹ',
    appointments: 'اپائنٹمنٹس',
    health: 'صحت',
    profile: 'پروفائل',
    checkSymptoms: 'اپنی علامات چیک کریں',
    bookAppointment: 'اپائنٹمنٹ بک کریں',
    medicalRecords: 'میڈیکل ریکارڈ',
    healthMonitoring: 'صحت کی نگرانی',
    emergency: 'ایمرجنسی مدد'
  }
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('English');
  const t = (key) => translations[language]?.[key] || translations.English[key] || key;
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
