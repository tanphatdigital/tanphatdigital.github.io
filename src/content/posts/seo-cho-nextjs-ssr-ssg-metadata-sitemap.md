---
title: "SEO cho Next.js: chọn SSR, SSG, ISR, cấu hình metadata, sitemap, robots và schema đúng chuẩn"
description: "Hướng dẫn SEO kỹ thuật cho website Next.js App Router: chọn cách kết xuất, Metadata API, canonical, hreflang, sitemap.ts, robots.ts, JSON-LD, ảnh, font, chuyển hướng, lỗi thường gặp và checklist."
pubDate: 2026-12-03
category: seo
tags: ["Next.js", "Technical SEO", "React"]
mainKeyword: "SEO cho Next.js"
secondaryKeywords: ["Next.js SEO", "SSR và SSG", "Next.js metadata", "sitemap Next.js", "generateMetadata", "Next.js App Router SEO", "ISR Next.js"]
service: seo
cover: { id: 1972464, slug: "javascript-code-1972464", alt: "Mã JavaScript trên màn hình soạn thảo" }
faq:
  - q: "Google có đọc được website React, Next.js không?"
    a: "Google có thể kết xuất JavaScript, nhưng chậm và kém ổn định hơn so với đọc HTML có sẵn. Next.js với SSG hoặc SSR trả về HTML đầy đủ ngay, giúp Google và các bot khác đọc nội dung dễ dàng."
  - q: "Nên dùng Pages Router hay App Router cho SEO?"
    a: "Cả hai đều làm SEO tốt được. App Router có Metadata API, sitemap.ts, robots.ts tích hợp và Server Components giúp giảm JavaScript gửi về trình duyệt, nên là lựa chọn mặc định cho dự án mới."
  - q: "Trang dùng 'use client' có bị ảnh hưởng SEO không?"
    a: "Client Component vẫn được kết xuất trước trên máy chủ ở lần tải đầu nên HTML vẫn có nội dung. Vấn đề chỉ xảy ra khi dữ liệu được tải sau trên trình duyệt (fetch trong useEffect), khiến HTML ban đầu không có nội dung đó."
  - q: "ISR có ảnh hưởng SEO không?"
    a: "ISR phục vụ trang tĩnh nhanh và tự cập nhật theo chu kỳ hoặc theo yêu cầu, rất phù hợp SEO cho trang nội dung. Cần đảm bảo trang cập nhật kịp khi nội dung thay đổi quan trọng (giá, tình trạng)."
---

Next.js là một trong những framework tốt nhất cho website cần tốc độ và SEO, nhưng "dùng Next.js" không tự động "chuẩn SEO". Chúng tôi từng kiểm tra nhiều website Next.js có HTML gần như trống vì dữ liệu tải sau trên trình duyệt, thiếu canonical, sitemap không cập nhật, hoặc mọi trang dùng chung một title.

Bài này hướng dẫn **SEO cho Next.js** theo App Router: chọn cách kết xuất, cấu hình metadata, canonical, hreflang, sitemap, robots, dữ liệu có cấu trúc, ảnh, font, chuyển hướng, cùng các lỗi thường gặp và checklist trước khi ra mắt.

## Bước 1: Chọn cách kết xuất phù hợp

| Cách | Hoạt động | Dùng cho | SEO |
|---|---|---|---|
| **SSG** (tạo trang tĩnh khi build) | HTML tạo sẵn khi build, phục vụ qua CDN | Trang giới thiệu, dịch vụ, bài viết ít đổi | Rất tốt, nhanh nhất |
| **ISR** (tái tạo tĩnh) | Trang tĩnh, tự tạo lại sau khoảng thời gian hoặc khi được yêu cầu | Blog, sản phẩm, danh mục cập nhật thường xuyên | Rất tốt |
| **SSR** (kết xuất mỗi yêu cầu) | HTML tạo trên máy chủ mỗi lần truy cập | Trang cần dữ liệu luôn mới, cá nhân hóa | Tốt, phụ thuộc tốc độ máy chủ |
| **CSR** (kết xuất trên trình duyệt) | HTML gần trống, JavaScript tải dữ liệu sau | Trang sau đăng nhập, bảng điều khiển | Không phù hợp trang cần SEO |

Nguyên tắc: **trang cần lên Google phải có nội dung chính trong HTML trả về từ máy chủ**. Với App Router, Server Components mặc định kết xuất trên máy chủ, chỉ cần tránh tải dữ liệu chính bằng `useEffect` phía trình duyệt.

### Ví dụ: trang bài viết dùng SSG + ISR

```tsx
// app/bai-viet/[slug]/page.tsx
export const revalidate = 3600; // tạo lại tối đa mỗi giờ

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <Article post={post} />;
}
```

Khi dùng headless CMS như Strapi, có thể kích hoạt tái tạo ngay khi xuất bản bằng webhook gọi `revalidatePath` hoặc `revalidateTag`. Xem [headless CMS Strapi là gì](/bai-viet/headless-cms-strapi-la-gi/).

### Trang không tồn tại

Gọi `notFound()` khi không có dữ liệu để trả mã 404 thật, tránh trang "trống" trả 200 (soft 404).

## Bước 2: Metadata

App Router có Metadata API: export `metadata` tĩnh hoặc hàm `generateMetadata` cho trang động.

### Metadata gốc trong layout

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: { default: 'Công ty ABC', template: '%s | Công ty ABC' },
  description: 'Mô tả ngắn về doanh nghiệp.',
  openGraph: { siteName: 'Công ty ABC', locale: 'vi_VN', type: 'website' },
  robots: { index: true, follow: true },
};
```

`metadataBase` giúp các URL tương đối (canonical, ảnh OG) thành URL tuyệt đối.

### Metadata động cho từng trang

```tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post.seoTitle ?? post.title,
    description: post.description,
    alternates: { canonical: `/bai-viet/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.description,
      images: [{ url: post.coverUrl, width: 1200, height: 630 }],
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
  };
}
```

Lưu ý:

- **Mỗi trang một title, description riêng**, lấy từ CMS, có trường cho biên tập viên chỉnh.
- **Title template** tự thêm tên thương hiệu; trang nào không muốn thêm có thể dùng `title.absolute`.
- **Dữ liệu dùng chung** giữa `generateMetadata` và trang: Next.js ghi nhớ kết quả `fetch` cùng tham số trong một lần kết xuất; với hàm lấy dữ liệu không dùng `fetch`, bọc bằng `cache` của React để tránh gọi hai lần.

## Bước 3: Canonical và URL nhất quán

- Khai báo `alternates.canonical` cho mọi trang có thể truy cập bằng nhiều URL (tham số, phân trang, bộ lọc).
- Thống nhất dấu gạch chéo cuối bằng `trailingSlash` trong `next.config` và dùng nhất quán trong liên kết, canonical, sitemap.
- Chuyển hướng `www` ↔ không `www`, `http` → `https` ở tầng hosting, CDN.
- Trang bộ lọc, sắp xếp: canonical về trang gốc, hoặc `robots: { index: false }`.

Xem [cấu trúc URL và sitemap chuẩn SEO](/bai-viet/cau-truc-url-sitemap-website-chuan-seo/).

## Bước 4: Đa ngôn ngữ và hreflang

```tsx
alternates: {
  canonical: '/vi/dich-vu/thiet-ke-website/',
  languages: {
    'vi': '/vi/dich-vu/thiet-ke-website/',
    'en': '/en/services/website-design/',
    'x-default': '/en/services/website-design/',
  },
},
```

Mỗi phiên bản ngôn ngữ có canonical trỏ về chính nó, hreflang hai chiều. Đặt `lang` đúng trên thẻ `<html>` trong layout của từng ngôn ngữ. Xem [website đa ngôn ngữ chuẩn SEO](/bai-viet/thiet-ke-website-da-ngon-ngu-chuan-seo/).

## Bước 5: Sitemap

```ts
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const services = await getAllServices();
  return [
    { url: 'https://example.com/', lastModified: new Date() },
    ...services.map((s) => ({ url: `https://example.com/dich-vu/${s.slug}/`, lastModified: s.updatedAt })),
    ...posts.map((p) => ({ url: `https://example.com/bai-viet/${p.slug}/`, lastModified: p.updatedAt })),
  ];
}
```

- Chỉ đưa URL chuẩn, trả 200, cho phép lập chỉ mục.
- `lastModified` lấy từ ngày cập nhật thật, không đặt ngày hiện tại cho mọi URL.
- Website lớn: tách nhiều sitemap bằng `generateSitemaps`.
- Sitemap cập nhật khi nội dung thay đổi (ISR hoặc tạo lại khi build).

## Bước 6: robots.txt

```ts
// app/robots.ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/tai-khoan/'] }],
    sitemap: 'https://example.com/sitemap.xml',
  };
}
```

Kiểm tra môi trường staging, preview không bị lập chỉ mục (bảo vệ bằng mật khẩu hoặc `noindex` theo biến môi trường), và **không** mang cấu hình chặn lên production. Chính sách với bot AI: xem [quản lý bot AI bằng robots.txt](/bai-viet/quan-ly-bot-ai-robots-txt-search-console/).

## Bước 7: Dữ liệu có cấu trúc (JSON-LD)

Chèn JSON-LD trong Server Component:

```tsx
export default async function PostPage({ params }) {
  const post = await getPost((await params).slug);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Person', name: post.author.name },
    publisher: { '@id': 'https://example.com/#organization' },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Article post={post} />
    </>
  );
}
```

Thay ký tự `<` để tránh chèn mã khi dữ liệu từ CMS chứa nội dung bất ngờ. Tạo hàm sinh schema riêng cho mỗi loại nội dung (Organization, Service, Product, BreadcrumbList, FAQPage). Xem [schema markup cho website doanh nghiệp](/bai-viet/schema-markup-cho-website-doanh-nghiep/).

## Bước 8: Ảnh

- Dùng thành phần `next/image`: tự tạo nhiều kích thước, định dạng hiện đại, lazy load mặc định.
- Ảnh LCP (ảnh lớn ở màn hình đầu): đặt `priority` để tải sớm, không lazy load.
- Khai báo `width`, `height` hoặc dùng `fill` với khung có tỉ lệ cố định, tránh CLS.
- `sizes` chính xác để điện thoại không tải ảnh quá lớn.
- `alt` mô tả nội dung ảnh, lấy từ trường bắt buộc trong CMS.

## Bước 9: Font và hiệu năng

- `next/font` tự lưu font trên chính máy chủ, giảm dịch chuyển bố cục; chọn `subsets` có tiếng Việt.
- Hạn chế `"use client"` ở cấp cao (layout), chỉ đặt ở thành phần cần tương tác.
- Script bên thứ ba qua `next/script` với chiến lược `afterInteractive` hoặc `lazyOnload`.
- Tải trễ thành phần nặng bằng `dynamic` import.

Đo bằng Core Web Vitals: [cách đo và tối ưu](/bai-viet/core-web-vitals-do-va-toi-uu/).

## Bước 10: Chuyển hướng

```js
// next.config.js
module.exports = {
  trailingSlash: true,
  async redirects() {
    return [
      { source: '/dich-vu-thiet-ke-web.html', destination: '/dich-vu/thiet-ke-website/', permanent: true },
    ];
  },
};
```

`permanent: true` tạo chuyển hướng vĩnh viễn (308, được công cụ tìm kiếm xử lý tương tự 301). Với hàng trăm, hàng nghìn chuyển hướng (ví dụ khi chuyển từ WordPress), cân nhắc xử lý ở middleware hoặc tầng CDN, đọc từ bảng ánh xạ. Xem [chuyển website cũ sang mới không mất SEO](/bai-viet/chuyen-website-cu-sang-moi-khong-mat-seo/).

## Bước 11: Trang lỗi và trạng thái

- `not-found.tsx` có nội dung hữu ích (tìm kiếm, liên kết trang chính) và trả 404 thật.
- Lỗi máy chủ trả 5xx đúng, không trả 200 kèm thông báo lỗi.
- Trang tạm thời không có dữ liệu do CMS lỗi: không để build ra trang trống được cache lâu.

## Bước 12: Liên kết nội bộ

Dùng `next/link` cho liên kết nội bộ: tạo thẻ `<a href>` chuẩn mà bot đọc được. Không dùng `onClick` với `router.push` cho liên kết điều hướng chính, vì bot không đi theo được. Xem [internal link và cấu trúc silo](/bai-viet/internal-link-cau-truc-silo/).

## Bước 13: Phân trang, tìm kiếm nội bộ, bộ lọc

- **Phân trang danh sách bài viết, sản phẩm:** mỗi trang một URL riêng (`/blog/page/2/` hoặc `?page=2`), canonical về chính nó, liên kết `<a>` thường giữa các trang. Không dùng nút "Tải thêm" chỉ bằng JavaScript làm cách duy nhất để truy cập nội dung cũ.
- **Trang kết quả tìm kiếm nội bộ:** `robots: { index: false }`.
- **Bộ lọc tạo tham số URL:** canonical về danh mục gốc, chỉ tạo trang tĩnh riêng cho tổ hợp có nhu cầu tìm kiếm thật.

## Bước 14: Theo dõi sau ra mắt

- Gửi sitemap trong Search Console, theo dõi báo cáo Lập chỉ mục trang.
- Kiểm tra vài URL quan trọng bằng công cụ Kiểm tra URL, so HTML kết xuất với nội dung mong muốn.
- Theo dõi Core Web Vitals theo nhóm trang.
- Thiết lập GA4 với sự kiện chuyển đổi (gửi form, bấm gọi). Với App Router, đảm bảo ghi nhận lượt xem trang khi điều hướng phía trình duyệt.
- Ghi lại mỗi lần triển khai lớn để đối chiếu khi số liệu thay đổi.

Nếu nhiều trang ở trạng thái chưa lập chỉ mục, xem [cách xử lý](/bai-viet/da-thu-thap-du-lieu-chua-lap-chi-muc/).

## Lỗi thường gặp trên website Next.js

| Lỗi | Hậu quả | Cách sửa |
|---|---|---|
| Tải nội dung chính bằng `useEffect` | HTML trống, bot khó đọc | Lấy dữ liệu trong Server Component |
| Mọi trang dùng chung title, description | Trùng lặp, CTR thấp | `generateMetadata` theo từng trang |
| Thiếu canonical | Trùng lặp do tham số | `alternates.canonical` |
| Sitemap tĩnh, không cập nhật | Trang mới chậm được phát hiện | `sitemap.ts` lấy từ CMS |
| Staging bị lập chỉ mục | Trùng lặp nội dung | Mật khẩu hoặc noindex theo môi trường |
| `notFound()` không được gọi | Soft 404 | Trả 404 thật |
| Ảnh LCP lazy load | LCP chậm | `priority` |
| Điều hướng bằng `onClick` | Bot không đi theo | `next/link` |
| Dấu gạch chéo cuối không nhất quán | Trùng URL, chuyển hướng thừa | `trailingSlash` thống nhất |

## Kiểm tra trước khi ra mắt

- [ ] Xem nguồn trang (`view-source:`) thấy nội dung chính, title, meta, canonical, JSON-LD.
- [ ] Công cụ Kiểm tra URL trong Search Console thấy HTML kết xuất đầy đủ.
- [ ] Mỗi trang có title, description riêng.
- [ ] Canonical, hreflang đúng.
- [ ] `/sitemap.xml`, `/robots.txt` đúng trên production.
- [ ] Schema hợp lệ trong Rich Results Test.
- [ ] 404 thật cho URL không tồn tại.
- [ ] Chuyển hướng URL cũ hoạt động.
- [ ] Core Web Vitals trên di động đạt ngưỡng.
- [ ] Staging, preview không bị lập chỉ mục.

## Ví dụ kiến trúc thực tế

Website kiến thức bạn đang đọc được xây bằng Astro (cùng nguyên tắc tạo trang tĩnh), triển khai trên GitHub Pages: mọi trang là HTML tĩnh, có canonical, Open Graph, BlogPosting, BreadcrumbList, FAQPage, sitemap tự sinh và loại trừ trang thẻ khỏi sitemap. Website chính của Tấn Phát Digital dùng Next.js với Strapi và PostgreSQL theo các nguyên tắc trong bài này.

## Làm cùng Tấn Phát Digital

Tấn Phát Digital xây website Next.js với SEO kỹ thuật được cấu hình đầy đủ từ đầu: kết xuất đúng loại trang, metadata từ CMS, sitemap, schema, chuyển hướng và Core Web Vitals đạt chuẩn khi bàn giao. Xem [dịch vụ thiết kế website](https://tanphatdigital.com/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh) và [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website). Nếu đang phân vân nền tảng, xem [Next.js hay WordPress](/bai-viet/nextjs-hay-wordpress-cho-website-doanh-nghiep/).
