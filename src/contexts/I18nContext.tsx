import React, { createContext, useContext, useEffect, useState } from "react";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

export type Language = "en" | "ar";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, options?: any) => string;
  isRTL: boolean;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
};

interface I18nProviderProps {
  children: React.ReactNode;
}

// Translation resources
const resources = {
  en: {
    translation: {
      // Common
      common: {
        loading: "Loading...",
        error: "An error occurred",
        success: "Success",
        cancel: "Cancel",
        save: "Save",
        delete: "Delete",
        edit: "Edit",
        view: "View",
        back: "Back",
        next: "Next",
        previous: "Previous",
        submit: "Submit",
        close: "Close",
        confirm: "Confirm",
        yes: "Yes",
        no: "No",
        search: "Search",
        filter: "Filter",
        sort: "Sort",
        refresh: "Refresh",
        export: "Export",
        import: "Import",
        download: "Download",
        upload: "Upload",
      },

      // Auth
      auth: {
        signIn: "Sign In",
        signUp: "Sign Up",
        signOut: "Sign Out",
        email: "Email",
        password: "Password",
        confirmPassword: "Confirm Password",
        forgotPassword: "Forgot Password?",
        rememberMe: "Remember Me",
        invalidCredentials: "Invalid email or password",
        emailRequired: "Email is required",
        passwordRequired: "Password is required",
        passwordMinLength: "Password must be at least 6 characters",
        passwordsDoNotMatch: "Passwords do not match",
        emailInvalid: "Please enter a valid email address",
        emailPlaceholder: "Enter your email",
        passwordPlaceholder: "Enter your password",
        confirmPasswordPlaceholder: "Confirm your password",
        confirmPasswordRequired: "Please confirm your password",
        enterCredentials: "Enter your credentials to access your account",
        createAccount: "Create your account to get started",
        noAccount: "Don't have an account?",
        hasAccount: "Already have an account?",
      },

      // Navigation
      nav: {
        dashboard: "Dashboard",
        campaigns: "Campaigns",
        analytics: "Analytics",
        media: "Media",
        users: "Users",
        settings: "Settings",
        profile: "Profile",
        notifications: "Notifications",
        help: "Help",
        support: "Support",
      },

      // Dashboard
      dashboard: {
        title: "Dashboard",
        welcome: "Welcome back",
        totalCampaigns: "Total Campaigns",
        activeCampaigns: "Active Campaigns",
        totalImpressions: "Total Impressions",
        totalClicks: "Total Clicks",
        ctr: "CTR",
        revenue: "Revenue",
        recentActivity: "Recent Activity",
        quickActions: "Quick Actions",
      },

      // Campaigns
      campaigns: {
        title: "Campaigns",
        create: "Create Campaign",
        edit: "Edit Campaign",
        delete: "Delete Campaign",
        name: "Campaign Name",
        status: "Status",
        budget: "Budget",
        duration: "Duration",
        targeting: "Targeting",
        media: "Media",
        impressions: "Impressions",
        clicks: "Clicks",
        ctr: "CTR",
        cost: "Cost",
        startDate: "Start Date",
        endDate: "End Date",
        statuses: {
          draft: "Draft",
          pending_approval: "Pending Approval",
          approved: "Approved",
          live: "Live",
          expired: "Expired",
          rejected: "Rejected",
        },
      },

      // Admin
      admin: {
        title: "Admin Panel",
        systemStatus: "System Status",
        userManagement: "User Management",
        campaignApproval: "Campaign Approval",
        mediaModeration: "Media Moderation",
        systemConfig: "System Configuration",
        auditLogs: "Audit Logs",
        compliance: "Compliance",
        monitoring: "Monitoring",
        testing: "Testing",
        utilities: "Utilities",
      },
    },
  },
  ar: {
    translation: {
      // Common
      common: {
        loading: "جاري التحميل...",
        error: "حدث خطأ",
        success: "نجح",
        cancel: "إلغاء",
        save: "حفظ",
        delete: "حذف",
        edit: "تعديل",
        view: "عرض",
        back: "رجوع",
        next: "التالي",
        previous: "السابق",
        submit: "إرسال",
        close: "إغلاق",
        confirm: "تأكيد",
        yes: "نعم",
        no: "لا",
        search: "بحث",
        filter: "تصفية",
        sort: "ترتيب",
        refresh: "تحديث",
        export: "تصدير",
        import: "استيراد",
        download: "تحميل",
        upload: "رفع",
      },

      // Auth
      auth: {
        signIn: "تسجيل الدخول",
        signUp: "إنشاء حساب",
        signOut: "تسجيل الخروج",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        confirmPassword: "تأكيد كلمة المرور",
        forgotPassword: "نسيت كلمة المرور؟",
        rememberMe: "تذكرني",
        invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
        emailRequired: "البريد الإلكتروني مطلوب",
        passwordRequired: "كلمة المرور مطلوبة",
        passwordMinLength: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
        passwordsDoNotMatch: "كلمات المرور غير متطابقة",
        emailInvalid: "يرجى إدخال عنوان بريد إلكتروني صحيح",
        emailPlaceholder: "أدخل بريدك الإلكتروني",
        passwordPlaceholder: "أدخل كلمة المرور",
        confirmPasswordPlaceholder: "أكد كلمة المرور",
        confirmPasswordRequired: "يرجى تأكيد كلمة المرور",
        enterCredentials: "أدخل بيانات الاعتماد للوصول إلى حسابك",
        createAccount: "أنشئ حسابك للبدء",
        noAccount: "ليس لديك حساب؟",
        hasAccount: "لديك حساب بالفعل؟",
      },

      // Navigation
      nav: {
        dashboard: "لوحة التحكم",
        campaigns: "الحملات",
        analytics: "التحليلات",
        media: "الوسائط",
        users: "المستخدمين",
        settings: "الإعدادات",
        profile: "الملف الشخصي",
        notifications: "الإشعارات",
        help: "المساعدة",
        support: "الدعم",
      },

      // Dashboard
      dashboard: {
        title: "لوحة التحكم",
        welcome: "مرحباً بعودتك",
        totalCampaigns: "إجمالي الحملات",
        activeCampaigns: "الحملات النشطة",
        totalImpressions: "إجمالي المشاهدات",
        totalClicks: "إجمالي النقرات",
        ctr: "معدل النقر",
        revenue: "الإيرادات",
        recentActivity: "النشاط الأخير",
        quickActions: "الإجراءات السريعة",
      },

      // Campaigns
      campaigns: {
        title: "الحملات",
        create: "إنشاء حملة",
        edit: "تعديل الحملة",
        delete: "حذف الحملة",
        name: "اسم الحملة",
        status: "الحالة",
        budget: "الميزانية",
        duration: "المدة",
        targeting: "الاستهداف",
        media: "الوسائط",
        impressions: "المشاهدات",
        clicks: "النقرات",
        ctr: "معدل النقر",
        cost: "التكلفة",
        startDate: "تاريخ البداية",
        endDate: "تاريخ الانتهاء",
        statuses: {
          draft: "مسودة",
          pending_approval: "في انتظار الموافقة",
          approved: "موافق عليه",
          live: "مباشر",
          expired: "منتهي الصلاحية",
          rejected: "مرفوض",
        },
      },

      // Admin
      admin: {
        title: "لوحة الإدارة",
        systemStatus: "حالة النظام",
        userManagement: "إدارة المستخدمين",
        campaignApproval: "موافقة الحملات",
        mediaModeration: "تعديل الوسائط",
        systemConfig: "إعدادات النظام",
        auditLogs: "سجلات التدقيق",
        compliance: "الامتثال",
        monitoring: "المراقبة",
        testing: "الاختبار",
        utilities: "الأدوات",
      },
    },
  },
};

// Initialize i18n
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    debug: import.meta.env.DEV,

    interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en");

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);

    // Update document direction
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("i18nextLng") as Language;
    const detectedLang = i18n.language as Language;

    const currentLang = savedLang || detectedLang || "en";
    setLanguage(currentLang);
  }, []);

  const isRTL = language === "ar";

  const value = {
    language,
    setLanguage,
    t: i18n.t,
    isRTL,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};
 