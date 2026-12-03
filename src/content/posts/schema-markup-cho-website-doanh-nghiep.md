---
title: "Schema markup cho website doanh nghiệp: loại nào cần dùng, cách viết JSON-LD và kiểm tra"
description: "Hướng dẫn schema markup cho website doanh nghiệp: Organization, LocalBusiness, Service, Product, Article, BreadcrumbList, FAQPage, cách liên kết bằng @id, mẫu JSON-LD, kiểm tra và lỗi thường gặp."
pubDate: 2026-12-03
category: seo
tags: ["Schema", "Dữ liệu có cấu trúc", "Technical SEO"]
mainKeyword: "schema markup"
secondaryKeywords: ["dữ liệu có cấu trúc", "JSON-LD", "schema Organization", "schema LocalBusiness", "rich results", "schema cho website doanh nghiệp", "schema Product"]
service: seo
cover: { id: 270360, slug: "turned-on-computer-monitor-displaying-text-270360", alt: "Màn hình máy tính hiển thị mã HTML" }
faq:
  - q: "Thêm schema có giúp tăng thứ hạng không?"
    a: "Schema không phải yếu tố xếp hạng trực tiếp. Nó giúp công cụ tìm kiếm hiểu chính xác nội dung và giúp trang đủ điều kiện hiển thị kết quả nhiều định dạng (giá, đánh giá, breadcrumb), từ đó có thể tăng tỉ lệ nhấp."
  - q: "Nên dùng JSON-LD hay Microdata?"
    a: "Google khuyến nghị JSON-LD vì dễ viết, dễ bảo trì, tách khỏi HTML hiển thị. Microdata và RDFa vẫn được hỗ trợ nhưng khó quản lý hơn."
  - q: "Có schema FAQPage thì có chắc hiện câu hỏi trên Google không?"
    a: "Không. Google đã giới hạn kết quả FAQ nhiều định dạng chủ yếu cho một số website uy tín về chính phủ và y tế. FAQPage vẫn hợp lệ và giúp máy hiểu nội dung, nhưng đừng kỳ vọng hiển thị đặc biệt."
  - q: "Schema có quan trọng với AI Search không?"
    a: "Dữ liệu có cấu trúc giúp hệ thống hiểu rõ thực thể (doanh nghiệp, sản phẩm, tác giả) và các thuộc tính. Google cho biết nội dung trong schema nên khớp với nội dung hiển thị; schema là một phần trong nền tảng giúp website được hiểu đúng."
---

Khi đọc trang web, con người hiểu ngay đâu là tên công ty, đâu là địa chỉ, đâu là giá sản phẩm. Máy thì không chắc chắn như vậy. **Schema markup** (dữ liệu có cấu trúc) là cách đánh dấu nội dung bằng từ vựng chuẩn của schema.org để công cụ tìm kiếm và các hệ thống AI hiểu chính xác: đây là một doanh nghiệp, tên là gì, ở đâu, giờ mở cửa, bán sản phẩm gì, giá bao nhiêu.

Bài này hướng dẫn chọn loại schema phù hợp cho website doanh nghiệp, cách viết bằng JSON-LD, cách liên kết các schema với nhau, kiểm tra và tránh lỗi.

## Schema mang lại gì

- **Hiểu chính xác:** công cụ tìm kiếm biết trang là dịch vụ, sản phẩm, bài viết hay hồ sơ doanh nghiệp.
- **Kết quả nhiều định dạng (rich results):** breadcrumb, giá và tình trạng còn hàng, đánh giá, thông tin sự kiện... hiển thị trên kết quả tìm kiếm, giúp nổi bật và tăng tỉ lệ nhấp.
- **Thực thể thương hiệu:** schema Organization với `sameAs` giúp nối website với các hồ sơ chính thức, hỗ trợ hệ thống nhận diện doanh nghiệp. Xem [thực thể thương hiệu cho AI Search](/bai-viet/thuc-the-thuong-hieu-cho-ai-search/).
- **Đủ điều kiện cho trải nghiệm mua sắm** của Google với schema Product kèm nguồn cấp dữ liệu.

Schema **không** phải yếu tố xếp hạng trực tiếp, và không đảm bảo rich result sẽ hiển thị.

## Định dạng: dùng JSON-LD

Có ba cách viết: JSON-LD, Microdata, RDFa. Google khuyến nghị **JSON-LD**: một khối mã JavaScript Object Notation đặt trong thẻ `<script type="application/ld+json">`, tách khỏi HTML hiển thị.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Tên doanh nghiệp",
  "url": "https://example.com"
}
</script>
```

## Các loại schema cần cho website doanh nghiệp

| Loại trang | Schema nên có |
|---|---|
| Toàn website (thường đặt ở trang chủ) | Organization hoặc LocalBusiness, WebSite |
| Trang dịch vụ | Service, BreadcrumbList |
| Trang sản phẩm | Product (kèm Offer, AggregateRating nếu có đánh giá thật), BreadcrumbList |
| Bài viết | Article hoặc BlogPosting, BreadcrumbList |
| Trang tác giả | Person (hoặc ProfilePage) |
| Trang có FAQ hiển thị | FAQPage |
| Trang liên hệ, chi nhánh | LocalBusiness cho từng địa điểm |
| Trang sự kiện | Event |
| Trang tuyển dụng | JobPosting |
| Video | VideoObject |

## Organization và LocalBusiness

**Organization** cho doanh nghiệp nói chung. **LocalBusiness** (và các loại con như Dentist, Restaurant, AutoRepair, HVACBusiness, LegalService...) cho doanh nghiệp có địa điểm phục vụ khách hoặc khu vực phục vụ.

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://example.com/#organization",
  "name": "Công ty Điện lạnh ABC",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "image": "https://example.com/cua-hang.jpg",
  "telephone": "+84 909 000 000",
  "email": "info@example.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Đường A",
    "addressLocality": "Quận 7",
    "addressRegion": "TP. Hồ Chí Minh",
    "addressCountry": "VN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 10.73, "longitude": 106.72 },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    "opens": "08:00", "closes": "18:00"
  }],
  "areaServed": ["Quận 7", "Nhà Bè", "Quận 4"],
  "sameAs": [
    "https://www.facebook.com/abc",
    "https://www.youtube.com/@abc"
  ]
}
```

Lưu ý:

- Tên, địa chỉ, điện thoại **khớp chính xác** với website và Google Business Profile.
- `sameAs` chỉ liệt kê hồ sơ chính thức do doanh nghiệp quản lý.
- Nhiều chi nhánh: mỗi chi nhánh một LocalBusiness trên trang riêng, có thể liên kết với tổ chức mẹ qua `parentOrganization`.

## WebSite

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://example.com/#website",
  "url": "https://example.com",
  "name": "Công ty Điện lạnh ABC",
  "publisher": { "@id": "https://example.com/#organization" },
  "inLanguage": "vi-VN"
}
```

Tên website trong schema WebSite góp phần giúp Google hiển thị đúng tên trang web trên kết quả tìm kiếm.

## Service

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Vệ sinh máy lạnh tại nhà",
  "serviceType": "Vệ sinh, bảo dưỡng máy lạnh",
  "description": "Vệ sinh máy lạnh treo tường, âm trần tại nhà, có mặt trong ngày tại Quận 7 và lân cận.",
  "provider": { "@id": "https://example.com/#organization" },
  "areaServed": "TP. Hồ Chí Minh",
  "offers": {
    "@type": "Offer",
    "price": "150000",
    "priceCurrency": "VND"
  }
}
```

Chỉ khai báo giá khi giá đó hiển thị trên trang.

## Product

Cho trang sản phẩm thương mại điện tử:

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Máy lọc nước RO 10 lõi ABC-10",
  "image": ["https://example.com/abc-10.jpg"],
  "description": "Máy lọc nước RO 10 lõi cho gia đình 4–6 người.",
  "sku": "ABC-10",
  "brand": { "@type": "Brand", "name": "ABC" },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/san-pham/abc-10/",
    "price": "6990000",
    "priceCurrency": "VND",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
```

Có thể bổ sung chính sách đổi trả, thông tin giao hàng và **AggregateRating, Review chỉ khi là đánh giá thật hiển thị trên trang**. Doanh nghiệp tự đánh giá về chính mình (ví dụ đặt AggregateRating cho Organization trên website của mình) không đủ điều kiện hiển thị sao đánh giá. Xem [website thương mại điện tử chuẩn SEO](/bai-viet/thiet-ke-website-thuong-mai-dien-tu-chuan-seo/).

## Article / BlogPosting

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Lịch vệ sinh máy lạnh hợp lý cho gia đình",
  "image": ["https://example.com/blog/anh.jpg"],
  "datePublished": "2027-01-10",
  "dateModified": "2027-02-01",
  "author": {
    "@type": "Person",
    "name": "Nguyễn Văn A",
    "url": "https://example.com/tac-gia/nguyen-van-a/"
  },
  "publisher": { "@id": "https://example.com/#organization" },
  "mainEntityOfPage": "https://example.com/blog/lich-ve-sinh-may-lanh/"
}
```

Tác giả có trang riêng với tiểu sử, chuyên môn giúp thể hiện kinh nghiệm và độ tin cậy của nội dung.

## BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": "https://example.com/" },
    { "@type": "ListItem", "position": 2, "name": "Dịch vụ", "item": "https://example.com/dich-vu/" },
    { "@type": "ListItem", "position": 3, "name": "Vệ sinh máy lạnh" }
  ]
}
```

Breadcrumb trên kết quả tìm kiếm giúp người dùng hiểu vị trí trang trong website. Nên có cả breadcrumb hiển thị trên trang.

## FAQPage

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "Vệ sinh máy lạnh mất bao lâu?",
    "acceptedAnswer": { "@type": "Answer", "text": "Khoảng 30–45 phút cho một máy treo tường." }
  }]
}
```

Lưu ý: Google đã thu hẹp việc hiển thị kết quả FAQ nhiều định dạng, chủ yếu cho website uy tín về chính phủ, y tế. Dùng FAQPage khi trang thật sự có phần câu hỏi hiển thị, nhưng không nên kỳ vọng hiển thị đặc biệt trên Google. Tương tự, kết quả HowTo đã không còn được hiển thị.

## Liên kết các schema bằng @id

Thay vì lặp lại thông tin doanh nghiệp ở mọi trang, đặt một `@id` cố định cho tổ chức (ví dụ `https://example.com/#organization`) và tham chiếu đến nó từ các schema khác (`publisher`, `provider`). Có thể gộp nhiều schema trong một khối bằng `@graph`:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://example.com/#organization", "name": "..." },
    { "@type": "WebSite", "@id": "https://example.com/#website", "publisher": { "@id": "https://example.com/#organization" } },
    { "@type": "Service", "name": "...", "provider": { "@id": "https://example.com/#organization" } }
  ]
}
```

Cách này tạo thành một "đồ thị" thống nhất, giúp máy hiểu tất cả thuộc về cùng một doanh nghiệp.

## Schema cho các trường hợp khác

### Tác giả (Person, ProfilePage)

Trang tác giả nên có schema Person với tên, chức danh, nơi làm việc (`worksFor` tham chiếu tổ chức), mô tả chuyên môn, `sameAs` đến hồ sơ LinkedIn hoặc trang chuyên môn. Google hỗ trợ ProfilePage cho trang hồ sơ người hoặc tổ chức.

### Sự kiện (Event)

Hội thảo, khai trương, khóa học có ngày giờ cụ thể: tên, thời gian bắt đầu, kết thúc, địa điểm (hoặc trực tuyến), người tổ chức, giá vé, tình trạng.

### Tuyển dụng (JobPosting)

Tin tuyển dụng có thể hiển thị trong trải nghiệm tìm việc của Google: chức danh, mô tả, ngày đăng, hạn, nơi làm việc, hình thức, mức lương (nếu công bố). Gỡ hoặc cập nhật khi đã tuyển xong.

### Video (VideoObject)

Video giới thiệu, hướng dẫn trên trang: tên, mô tả, ảnh thu nhỏ, ngày tải lên, thời lượng, đường dẫn nội dung hoặc trình phát nhúng. Giúp video xuất hiện trong kết quả video.

### Dự án, case study

Không có loại schema riêng cho "dự án". Có thể dùng Article cho bài case study, hoặc CreativeWork với thông tin khách hàng, dịch vụ liên quan. Quan trọng hơn là nội dung có số liệu, quy trình thật.

## Lộ trình triển khai cho website đang có

1. **Tuần 1:** kiểm tra schema hiện tại bằng Rich Results Test trên trang chủ, trang dịch vụ, bài viết, sản phẩm. Liệt kê trùng lặp, lỗi.
2. **Tuần 2:** chuẩn hóa Organization/LocalBusiness và WebSite với `@id`, khớp thông tin Google Business Profile.
3. **Tuần 3:** BreadcrumbList toàn website, Article cho bài viết với tác giả.
4. **Tuần 4:** Service cho trang dịch vụ, Product cho sản phẩm.
5. **Sau đó:** theo dõi báo cáo Search Console, cập nhật khi thay đổi thông tin.

## Nguyên tắc chung của Google

- **Schema mô tả nội dung có trên trang.** Không đánh dấu thông tin người dùng không nhìn thấy.
- **Đúng sự thật:** không đánh giá giả, giá sai, giờ mở cửa sai.
- **Đúng loại:** đánh dấu trang dịch vụ là Product để mong hiện sao đánh giá là sai hướng dẫn.
- **Đầy đủ thuộc tính bắt buộc** cho loại rich result muốn đủ điều kiện.
- **Vi phạm có thể bị xử lý thủ công**, mất khả năng hiển thị rich result.

## Triển khai theo nền tảng

### WordPress

Plugin SEO phổ biến tạo sẵn Organization, WebSite, Article, BreadcrumbList. Bổ sung LocalBusiness, Service, Product qua cấu hình plugin hoặc mã trong theme con. Kiểm tra không bị trùng schema do theme, plugin khác cũng chèn. Xem [thiết kế website WordPress chuẩn SEO](/bai-viet/thiet-ke-website-wordpress-chuan-seo/).

### Next.js và headless CMS

Sinh JSON-LD từ dữ liệu có cấu trúc trong CMS: mỗi loại nội dung có hàm tạo schema tương ứng. Ưu điểm là schema luôn khớp nội dung và nhất quán toàn website. Xem [SEO cho Next.js](/bai-viet/seo-cho-nextjs-ssr-ssg-metadata-sitemap/).

### Google Tag Manager

Có thể chèn JSON-LD qua Tag Manager, nhưng schema phụ thuộc JavaScript, khó bảo trì. Nên đặt trực tiếp trong HTML khi có thể.

## Kiểm tra

1. **Kiểm tra kết quả nhiều định dạng** (Rich Results Test) của Google: xem trang đủ điều kiện cho loại rich result nào, lỗi và cảnh báo.
2. **Schema Markup Validator** (validator.schema.org): kiểm tra cú pháp với toàn bộ từ vựng schema.org.
3. **Search Console:** các báo cáo trong mục Nâng cao/Kết quả nhiều định dạng (Breadcrumb, Sản phẩm, Đoạn trích người bán...) cho thấy lỗi trên toàn website.
4. **Kiểm tra URL** để xem schema trong HTML Google kết xuất.

## Lỗi thường gặp

1. Schema trùng lặp: hai Organization khác nhau từ theme và plugin.
2. Thông tin trong schema khác nội dung hiển thị (giá, địa chỉ, giờ mở cửa).
3. AggregateRating giả hoặc tự đánh giá doanh nghiệp.
4. Dùng sai loại: Product cho dịch vụ, LocalBusiness cho doanh nghiệp không phục vụ khách theo địa điểm.
5. `sameAs` liệt kê trang không phải hồ sơ chính thức.
6. URL tương đối thay vì tuyệt đối.
7. Thiếu thuộc tính bắt buộc nên không đủ điều kiện rich result.
8. Không cập nhật khi đổi địa chỉ, số điện thoại, giá.

## Checklist schema cho website doanh nghiệp

- [ ] Organization hoặc LocalBusiness có `@id`, logo, liên hệ, địa chỉ, `sameAs`.
- [ ] WebSite với tên website.
- [ ] BreadcrumbList trên các trang có cấp bậc.
- [ ] Service cho trang dịch vụ, Product cho sản phẩm.
- [ ] BlogPosting/Article cho bài viết, có tác giả, ngày sửa đổi.
- [ ] FAQPage chỉ khi FAQ hiển thị.
- [ ] Không lỗi trong Rich Results Test và Search Console.
- [ ] Thông tin khớp với nội dung trang và hồ sơ doanh nghiệp.

## Làm cùng Tấn Phát Digital

Mọi website Tấn Phát Digital thiết kế đều có schema sinh tự động từ dữ liệu nội dung, liên kết bằng `@id`, kiểm tra trước khi bàn giao. Website kiến thức này cũng dùng Organization, WebSite, BlogPosting, BreadcrumbList, FAQPage. Với website hiện có, schema là một hạng mục trong [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website). Xem thêm [checklist GEO 2027](/bai-viet/checklist-geo-2027/) và [dịch vụ SEO tổng thể](/bai-viet/dich-vu-seo-tong-the-gom-nhung-gi/).
