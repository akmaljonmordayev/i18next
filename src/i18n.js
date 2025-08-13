import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  uz: {
    translation: {
      sectionHeading: "Mijozlarimiz uchun yaratgan ishlarimiz",
      sectionSubtitle: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.`,
      sectionButton: `Batafsil ma'lumot oling`,
      headerLink1: "Bosh sahifa",
      headerLink2: "Biz haqimizda",
      headerLink3: "Loyihalar",
    },
  },
  en: {
    translation: {
      sectionHeading: "Work that we produce for our clients",
      sectionSubtitle: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.`,
      sectionButton: `Get more details`,
      headerLink1: "Home",
      headerLink2: "About us",
      headerLink3: "Portfolio",
    },
  },
  ru: {
    translation: {
      sectionHeading: "Работа, которую мы выполняем для наших клиентов",
      sectionSubtitle: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.`,
      sectionButton: `Узнать больше`,
      headerLink1: "Главная",
      headerLink2: "О нас",
      headerLink3: "Портфолио",
    },
  },
};

const savedLanguage = localStorage.getItem("appLanguage") || "uz";

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
