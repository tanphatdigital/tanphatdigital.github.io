---
title: "SEO cho Next.js: SSR, SSG, metadata, sitemap và những lỗi hay gặp"
description: "Hướng dẫn kỹ thuật làm SEO cho website Next.js (App Router): chọn cách render, generateMetadata, canonical, sitemap.ts, robots.ts, schema JSON-LD và hreflang."
pubDate: 2026-12-03
category: seo
tags: ["Next.js", "Technical SEO", "Lập trình"]
service: seo
cover: { id: 1972464, slug: "javascript-code-1972464", alt: "Mã JavaScript trên màn hình soạn thảo" }
faq:
  - q: "Next.js có tốt cho SEO không?"
    a: "Có, nếu nội dung được render phía server hoặc dựng tĩnh. Rủi ro SEO chỉ xuất hiện khi nội dung chính được tải bằng JavaScript phía client sau khi trang hiển thị."
  - q: "Nên dùng SSG hay SSR?"
    a: "Dùng dựng tĩnh (kèm làm mới định kỳ) cho trang ít thay đổi như bài viết, trang dịch vụ. Dùng SSR cho trang phụ thuộc dữ liệu theo từng lượt truy cập như kết quả tìm kiếm, giá thay đổi liên tục."
  - q: "Có cần plugin SEO như WordPress không?"
    a: "Không. App Router có sẵn Metadata API, file sitemap.ts và robots.ts. Phần còn lại như schema và canonical được viết trực tiếp trong code."
---

Next.js là framework chúng tôi dùng cho phần lớn dự án website mới. Nó cho phép đạt tốc độ và kiểm soát SEO rất cao, nhưng chỉ khi được cấu hình đúng. Bài này tổng hợp những gì cần làm với **App Router**, kèm các lỗi hay gặp khi nhận audit website Next.js do đơn vị khác làm.

## 1. Chọn đúng cách render

Đây là quyết định ảnh hưởng SEO lớn nhất.

| Cách render | Khi nào dùng | Ghi chú SEO |
|---|---|---|
| Dựng tĩnh (SSG) | Trang giới thiệu, dịch vụ, bài viết | Tốt nhất: HTML có sẵn, rất nhanh |
| Dựng tĩnh + làm mới (ISR) | Bài viết, sản phẩm cập nhật vài lần mỗi ngày | Nhanh như SSG, nội dung vẫn mới |
| Render phía server (SSR) | Trang phụ thuộc dữ liệu theo từng request | Tốt, nhưng TTFB phụ thuộc server |
| Render phía client (CSR) | Khu vực sau đăng nhập, dashboard | Không dùng cho nội dung cần SEO |

Trong App Router, component mặc định là Server Component, nên nội dung tự có trong HTML. Lỗi hay gặp là đánh dấu `'use client'` ở cả trang rồi gọi API trong `useEffect`. Khi đó HTML trả về gần như rỗng.

Làm mới định kỳ cho một trang:

```ts
// app/bai-viet/[slug]/page.tsx
export const revalidate = 3600; // làm mới tối đa mỗi giờ
```

Tốt hơn nữa là dùng webhook từ CMS gọi `revalidatePath()` hoặc `revalidateTag()` mỗi khi biên tập viên đăng bài.

## 2. Metadata: title, description, canonical

Khai báo `metadataBase` một lần ở layout gốc để mọi URL tương đối được chuyển thành URL đầy đủ:

```ts
// app/layout.tsx
export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: { default: 'Công ty ABC', template: '%s' },
  openGraph: { siteName: 'Công ty ABC', locale: 'vi_VN', type: 'website' },
};
```

Trang động dùng `generateMetadata`:

```ts
export async function generateMetadata({ params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    alternates: { canonical: `/bai-viet/${slug}` },
    openGraph: { title: post.title, images: [post.cover] },
  };
}
```

**Lỗi hay gặp:**

- Quên `alternates.canonical`, dẫn tới URL có tham số (`?utm_source=...`) bị index thành trang trùng lặp.
- Mọi trang dùng chung một description từ layout.
- Title template thêm hậu tố dài khiến tiêu đề bị cắt trên kết quả tìm kiếm.

## 3. Sitemap và robots

```ts
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  return [
    { url: 'https://example.com/', lastModified: new Date() },
    ...posts.map((p) => ({
      url: `https://example.com/bai-viet/${p.slug}`,
      lastModified: p.updatedAt,
    })),
  ];
}
```

```ts
// app/robots.ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] },
    sitemap: 'https://example.com/sitemap.xml',
  };
}
```

Website lớn (trên vài chục nghìn URL) nên dùng `generateSitemaps` để chia thành nhiều file.

**Lỗi hay gặp:** `lastModified: new Date()` cho mọi URL. Ngày sửa đổi phải là ngày nội dung thật sự thay đổi, nếu không Google sẽ bỏ qua tín hiệu này.

## 4. Schema JSON-LD

Render trực tiếp trong Server Component:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
```

Sinh `jsonLd` từ dữ liệu CMS, không viết tay. Chi tiết từng loại schema xem bài [schema markup cho website doanh nghiệp](/bai-viet/schema-markup-cho-website-doanh-nghiep/).

## 5. Đa ngôn ngữ và hreflang

Với website nhiều ngôn ngữ (ví dụ `/vi/` và `/en/`), khai báo bản thay thế trong metadata:

```ts
alternates: {
  canonical: `/vi/dich-vu/${slug}`,
  languages: {
    'vi-VN': `/vi/dich-vu/${slug}`,
    'en-US': `/en/services/${slug}`,
  },
},
```

Mỗi bản ngôn ngữ phải trỏ tới tất cả bản còn lại, kể cả chính nó. Đừng tự động chuyển hướng theo ngôn ngữ trình duyệt ở trang gốc, vì Googlebot có thể không bao giờ thấy được các phiên bản khác.

## 6. Ảnh, font và tốc độ

- Dùng `next/image` với `sizes` chính xác. Ảnh đầu trang đặt `priority`.
- Dùng `next/font` để tự lưu trữ font, tránh CLS và request tới máy chủ bên ngoài.
- Script bên thứ ba dùng `next/script` với `strategy="lazyOnload"` nếu không cần ngay.

Xem cách đo và xử lý trong bài [Core Web Vitals](/bai-viet/core-web-vitals-do-va-toi-uu/).

## 7. Các lỗi kỹ thuật khác cần kiểm tra

- **Trang 404 trả về mã 200 (soft 404).** Dùng `notFound()` khi không có dữ liệu.
- **Không nhất quán dấu `/` cuối URL.** Cấu hình `trailingSlash` một lần và giữ cố định.
- **Môi trường staging bị index.** Thêm `noindex` qua biến môi trường cho mọi môi trường không phải production.
- **Redirect bằng JavaScript** thay vì `redirect()` hoặc cấu hình `redirects` trong `next.config`.

## Checklist nhanh trước khi ra mắt

- [ ] Nội dung chính có trong HTML khi xem nguồn trang (View Source).
- [ ] Mỗi trang có title, description, canonical riêng.
- [ ] `sitemap.xml` và `robots.txt` truy cập được, đúng domain production.
- [ ] Schema hợp lệ khi kiểm tra bằng Rich Results Test.
- [ ] Redirect 301 đầy đủ nếu chuyển từ website cũ.
- [ ] Search Console đã xác minh, đã gửi sitemap.

Đội ngũ Tấn Phát Digital áp dụng toàn bộ checklist này cho mọi dự án [thiết kế website Next.js](https://tanphatdigital.com/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh). Nếu website Next.js hiện tại của bạn chưa được index tốt, [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website) bắt đầu bằng một lượt audit kỹ thuật theo đúng các mục trên.
