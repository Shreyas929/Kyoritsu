export type Lang = "en" | "ja"

export const translations = {
  en: {
    nav: {
      coe: "Center of Excellence",
      home: "Home",
      projects: "Projects",
      about: "About",
    },
    hero: {
      partners: "NITTE University × Kyoritsu Electric Co., Ltd.",
      coe: "Center of Excellence",
      portal: "Project Showcase Portal",
      desc: "Explore innovative AI-powered engineering solutions developed through academia-industry collaboration.",
      cta: "Explore Projects",
    },
    welcome: {
      label: "Welcome",
      title: "Welcome to the Center of Excellence Project Portal.",
      desc: "This platform provides access to AI-powered applications and engineering solutions developed through collaboration between NITTE University and Kyoritsu Electric Co., Ltd.",
    },
    showcase: {
      label: "Project Showcase",
      title: "AI-Powered Engineering Applications",
      desc: "Launch any application below to explore solutions built under the Center of Excellence.",
    },
    status: {
      running: "Running",
      sleeping: "Sleeping",
      maintenance: "Maintenance",
    },
    openApp: "Open Application",
    about: {
      label: "About",
      title: "Advancing Innovation Through Collaboration",
      desc: "The Center of Excellence promotes advanced research, innovation, and industry-academia collaboration in AI and engineering technologies.",
    },
    footer: {
      rights: "© 2026 All Rights Reserved",
      tagline: "Academia-Industry Collaboration Portal",
    },
  },
  ja: {
    nav: {
      coe: "センター・オブ・エクセレンス",
      home: "ホーム",
      projects: "プロジェクト",
      about: "概要",
    },
    hero: {
      partners: "ニッテ大学 × 共立電気株式会社",
      coe: "センター・オブ・エクセレンス",
      portal: "プロジェクト展示ポータル",
      desc: "産学連携によって開発された革新的なAIエンジニアリングソリューションをご覧ください。",
      cta: "プロジェクトを見る",
    },
    welcome: {
      label: "ようこそ",
      title: "センター・オブ・エクセレンス プロジェクトポータルへようこそ。",
      desc: "本プラットフォームでは、ニッテ大学と共立電気株式会社の共同研究によって開発されたAIアプリケーションをご利用いただけます。",
    },
    showcase: {
      label: "プロジェクト展示",
      title: "AIエンジニアリングアプリケーション",
      desc: "以下のアプリケーションを起動して、センター・オブ・エクセレンスで開発されたソリューションをご覧ください。",
    },
    status: {
      running: "稼働中",
      sleeping: "スリープ中",
      maintenance: "メンテナンス中",
    },
    openApp: "アプリを開く",
    about: {
      label: "概要",
      title: "連携によるイノベーションの推進",
      desc: "センター・オブ・エクセレンスは、AIおよび工学分野における研究、イノベーション、産学連携を推進しています。",
    },
    footer: {
      rights: "© 2026 All Rights Reserved",
      tagline: "産学連携ポータル",
    },
  },
} as const
