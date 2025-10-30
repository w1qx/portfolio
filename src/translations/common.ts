interface Translations {
  [key: string]: {
    en: string;
    ar: string;
  };
}

import { useLanguage } from "@/context/LanguageContext";

export const navLinks = {
  home: { en: 'Home', ar: 'الرئيسية' },
  about: { en: 'About', ar: 'من أنا' },
  projects: { en: 'Projects', ar: 'المشاريع' },
  services: { en: 'Services', ar: 'الخدمات' },
  contact: { en: 'Contact', ar: 'اتصل بي' },
};

export const heroContent = {
  greeting: { en: 'Hello, I\'m', ar: 'مرحباً، أنا' },
  name: { en: 'Waleed Khalid', ar: 'وليد خالد' },
  role: { 
    en: 'DevOps Engineer', 
    ar: 'مهندس ديف أوبس' 
  },
  description: {
    en: 'I love turning messy deployments into smooth, observable and scalable systems.',
    ar: 'أحب تحويل النشرات الفوضوية إلى أنظمة سلسة وقابلة للمراقبة والتوسع.'
  },
  cta: {
    primary: { en: 'View My Work', ar: 'مشاهدة أعمالي' },
    secondary: { en: 'Contact Me', ar: 'اتصل بي' },
  },
  scroll: { en: 'Scroll Down', ar: 'انتقل للأسفل' },
};

export const aboutContent = {
  title: {
    en: 'About Me',
    ar: 'معلومات عني',
  },
  description: {
    en: 'I\'m a DevOps Engineer proficient in Docker, CI/CD, and Cloud Infrastructure with a focus on automation, observability, and reliability. I enjoy building pipelines, containerized workflows, and scalable infra — and collaborating closely with teams to ship faster, safer.',
    ar: 'أنا مهندس ديف أوبس متمكن في Docker و CI/CD وبنية السحابة، مع تركيز على الأتمتة والمراقبة والموثوقية. أستمتع ببناء خطوط الأنابيب وسير العمل المعتمدة على الحاويات والبنية التحتية القابلة للتوسع - والتعاون عن كثب مع الفرق لإنجاز العمل بشكل أسرع وأكثر أمانًا.'
  },
  stats: {
    experience: { en: 'Years of experience', ar: 'سنوات من الخبرة' },
    technologies: { en: 'Technologies mastered', ar: 'تقنيات أتقنتها' },
    companies: { en: 'Companies worked with', ar: 'شركة تعاونت معها' },
  },
};

export const projectsContent = {
  title: {
    en: 'My Projects',
    ar: 'مشاريعي',
  },
  viewProject: {
    en: 'View Project',
    ar: 'عرض المشروع',
  },
};

export const servicesContent = {
  title: {
    en: 'My Services',
    ar: 'خدماتي',
  },
  items: [
    {
      title: {
        en: 'CI/CD Pipelines',
        ar: 'خطوط أنابيب CI/CD',
      },
      description: {
        en: 'Automated build, test, and deployment pipelines',
        ar: 'أتمتة عمليات البناء والاختبار والنشر',
      },
    },
    {
      title: {
        en: 'Cloud Infrastructure',
        ar: 'البنية التحتية السحابية',
      },
      description: {
        en: 'Scalable and reliable cloud solutions',
        ar: 'حلول سحابية قابلة للتوسع وموثوقة',
      },
    },
    {
      title: {
        en: 'Containerization',
        ar: 'التعبئة في حاويات',
      },
      description: {
        en: 'Docker and Kubernetes expertise',
        ar: 'خبرة في Docker و Kubernetes',
      },
    },
  ],
};

export const contactContent = {
  title: {
    en: 'Get In Touch',
    ar: 'تواصل معي',
  },
  form: {
    name: { en: 'Name', ar: 'الاسم' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    message: { en: 'Message', ar: 'الرسالة' },
    submit: { en: 'Send Message', ar: 'إرسال الرسالة' },
    success: { en: 'Message sent successfully!', ar: 'تم إرسال الرسالة بنجاح!' },
  },
};

export const footerContent = {
  rights: {
    en: 'All rights reserved',
    ar: 'جميع الحقوق محفوظة',
  },
  madeWith: {
    en: 'Made with',
    ar: 'مصنوع بـ',
  },
};

// Helper function to use translations
export const useTranslations = (translations: any) => {
  const { language } = useLanguage();
  
  return (key: string) => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Missing translation for key: ${key}`);
      return key;
    }
    return translation[language] || translation.en;
  };
};
