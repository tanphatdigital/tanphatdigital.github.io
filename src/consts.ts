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
    'https://www.youtube.com/@tanphatdigital',
    'https://www.threads.com/@tanphatdigital',
    'https://www.linkedin.com/in/tanphatdigital',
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
  crm: {
    label: 'Dịch vụ thiết kế Dashboard & CRM doanh nghiệp',
    url: `${BASE}/vi/services/thiet-ke-dashboard-crm-doanh-nghiep`,
    pitch: 'CRM, dashboard điều hành và web app quản lý nội bộ may đo theo đúng quy trình của doanh nghiệp, bàn giao mã nguồn.',
  },
  geo: {
    label: 'Dịch vụ GEO tổng thể',
    url: `${BASE}/vi/services/dich-vu-geo`,
    pitch: 'Tối ưu để website được AI Overviews, AI Mode, ChatGPT, Perplexity chọn làm nguồn, đo bằng số liệu thật.',
  },
  seoTotal: {
    label: 'Dịch vụ SEO tổng thể',
    url: `${BASE}/vi/services/dich-vu-seo-tong-the`,
    pitch: 'SEO Onpage, Offpage và Technical trong một kế hoạch thống nhất, báo cáo theo dữ liệu thật.',
  },
  maps: {
    label: 'Dịch vụ SEO Google Maps',
    url: `${BASE}/vi/services/dich-vu-google-maps`,
    pitch: 'Tối ưu Google Business Profile và Local SEO để khách quanh khu vực tìm thấy doanh nghiệp.',
  },
  landing: {
    label: 'Dịch vụ thiết kế landing page',
    url: `${BASE}/vi/services/dich-vu-thiet-ke-landing-page`,
    pitch: 'Landing page tối ưu chuyển đổi cho chiến dịch quảng cáo, có tracking và kết nối CRM.',
  },
  ecommerce: {
    label: 'Thiết kế website thương mại điện tử',
    url: `${BASE}/vi/services/goi-website-thuong-mai-dien-tu`,
    pitch: 'Website bán hàng có giỏ hàng, thanh toán online, quản lý đơn và kho, tối ưu SEO cho danh mục sản phẩm.',
  },
  speed: {
    label: 'Dịch vụ tối ưu tốc độ website',
    url: `${BASE}/vi/services/dich-vu-toi-uu-toc-do-website`,
    pitch: 'Đưa Core Web Vitals về vùng xanh, có báo cáo trước và sau khi tối ưu.',
  },
  wordpress: {
    label: 'Thiết kế website WordPress',
    url: `${BASE}/vi/services/thiet-ke-website-wordpress`,
    pitch: 'Website WordPress dễ tự quản trị, cấu hình SEO chuẩn từ đầu, bảo mật đầy đủ.',
  },
  uiux: {
    label: 'Dịch vụ UI/UX Design',
    url: `${BASE}/vi/services/ui-ux-design`,
    pitch: 'Nghiên cứu người dùng, wireframe, prototype và design system để giao diện dễ dùng, dễ chuyển đổi.',
  },
  content: {
    label: 'Dịch vụ viết content SEO',
    url: `${BASE}/vi/services/dich-vu-viet-content-seo`,
    pitch: 'Xây content pillar và cluster theo nghiên cứu từ khóa, có internal link và cập nhật định kỳ.',
  },
  enterprise: {
    label: 'Gói giải pháp doanh nghiệp',
    url: `${BASE}/vi/services/goi-giai-phap-doanh-nghiep`,
    pitch: 'Web app, CRM, ERP và hệ thống nội bộ theo yêu cầu riêng, tư vấn kiến trúc trước khi làm.',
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
  'crm-dashboard': {
    name: 'CRM & Dashboard',
    description: 'Xây CRM và dashboard điều hành may đo: quy trình, dữ liệu, tích hợp và đo hiệu quả.',
  },
  geo: {
    name: 'GEO & AI Search',
    description: 'Tối ưu để doanh nghiệp xuất hiện trong AI Overviews, AI Mode, ChatGPT và Perplexity.',
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

// Logo chính thức lấy từ tanphatdigital.com
export const LOGO_MARK = 'https://tanphatdigital.com/logo/tan-phat-digital-mark.svg';
