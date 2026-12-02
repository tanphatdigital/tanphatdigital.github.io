export const SITE = {
  name: 'Tấn Phát Digital – Kiến thức Web & SEO',
  shortName: 'TPD Knowledge',
  url: 'https://tanphatdigital.github.io',
  description:
    'Kiến thức thực chiến về công nghệ web và SEO từ đội ngũ Tấn Phát Digital: Next.js, WordPress, Core Web Vitals, schema, technical SEO và vận hành website doanh nghiệp.',
  locale: 'vi_VN',
  lang: 'vi',
  ogImage: '/og-default.png',
  // Dán mã xác minh Google Search Console / Bing vào đây (chỉ phần content="...")
  googleVerification: 'ydR69MRU-g9Cy_fdwLbskbNiRP72NHnKuMwvd2TONNM',
  bingVerification: '',
};

export const ORG = {
  name: 'Tấn Phát Digital',
  url: 'https://tanphatdigital.com',
  logo: 'https://tanphatdigital.com/logo/tan-phat-digital-mark.svg',
  phone: '+84374225294',
  email: 'info@tanphatdigital.com',
  address: 'Bình Thạnh, TP. Hồ Chí Minh',
  sameAs: [
    'https://tanphatdigital.com',
    'https://www.facebook.com/tanphatdigital',
    'https://www.instagram.com/tanphatdigital',
    'https://www.tiktok.com/@tanphatdigital',
    'https://github.com/tanphatdigital',
    'https://tanphatdigital.hashnode.dev',
    'https://tanphatdigitalvn.blogspot.com',
    'https://sites.google.com/view/tanphatdigital',
  ],
};

export const AUTHOR = {
  slug: 'nguyen-van-tan-phat',
  name: 'Nguyễn Văn Tấn Phát',
  shortName: 'Phát',
  jobTitle: 'Giám đốc Tấn Phát Digital',
  bio: 'Nhà sáng lập Tấn Phát Digital, agency thiết kế website chuẩn SEO tại TP.HCM với hơn 100 dự án ở 21 ngành nghề. Trực tiếp làm kiến trúc kỹ thuật (Next.js, Strapi, NestJS, WordPress) và chiến lược SEO cho khách hàng SME trong và ngoài nước.',
  github: 'https://github.com/nguyenvantanphatit',
};

const BASE = 'https://tanphatdigital.com';
export const SERVICES = {
  web: {
    label: 'Dịch vụ thiết kế website',
    url: `${BASE}/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh`,
    pitch: 'Website chuẩn SEO, tốc độ cao, xây trên Next.js hoặc WordPress theo đúng quy trình bán hàng của doanh nghiệp.',
  },
  seo: {
    label: 'Dịch vụ SEO website',
    url: `${BASE}/vi/services/seo-website`,
    pitch: 'Audit kỹ thuật, chiến lược từ khóa và nội dung, báo cáo minh bạch theo dữ liệu Search Console.',
  },
  maintain: {
    label: 'Dịch vụ bảo trì website',
    url: `${BASE}/vi/services/dich-vu-bao-tri-website-tai-ho-chi-minh`,
    pitch: 'Cập nhật, sao lưu, giám sát bảo mật và tốc độ hằng tháng để website luôn ổn định.',
  },
  contact: {
    label: 'Liên hệ Tấn Phát Digital',
    url: `${BASE}/vi/contact`,
    pitch: 'Trao đổi trực tiếp về dự án của bạn. Hotline/Zalo: 0374 225 294.',
  },
} as const;

export type ServiceKey = keyof typeof SERVICES;

export const CATEGORIES = {
  'cong-nghe-web': {
    name: 'Công nghệ web',
    description: 'Lựa chọn nền tảng, kiến trúc, hiệu năng và bảo mật cho website doanh nghiệp.',
  },
  seo: {
    name: 'SEO',
    description: 'Technical SEO, cấu trúc nội dung, schema và cách đọc dữ liệu Google Search Console.',
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

// Logo chính thức lấy từ tanphatdigital.com
export const LOGO_MARK = 'https://tanphatdigital.com/logo/tan-phat-digital-mark.svg';
