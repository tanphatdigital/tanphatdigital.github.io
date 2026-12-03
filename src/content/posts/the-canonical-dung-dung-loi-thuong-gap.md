---
title: "Thẻ canonical là gì? Cách dùng đúng và 10 lỗi canonical thường gặp"
description: "Thẻ canonical là gì, Google dùng canonical thế nào, cách khai báo đúng cho trang tham số, phân trang, đa ngôn ngữ, thương mại điện tử, và 10 lỗi canonical thường gặp kèm cách kiểm tra."
pubDate: 2027-01-15
category: seo
tags: ["Canonical", "SEO kỹ thuật", "Nội dung trùng lặp"]
mainKeyword: "thẻ canonical"
secondaryKeywords: ["canonical là gì", "rel canonical", "nội dung trùng lặp", "URL chuẩn", "Google chọn canonical khác", "canonical thương mại điện tử"]
service: seo
cover: { id: 13628541, slug: "google-search-engine-on-screen-13628541", alt: "Trang tìm kiếm Google trên màn hình" }
faq:
  - q: "Canonical có bắt buộc Google làm theo không?"
    a: "Không. Canonical là tín hiệu gợi ý. Google xem xét cùng các tín hiệu khác như chuyển hướng, liên kết nội bộ, sitemap, HTTPS và có thể chọn URL chuẩn khác với khai báo."
  - q: "Mỗi trang có cần canonical trỏ về chính nó không?"
    a: "Không bắt buộc nhưng nên có. Canonical tự tham chiếu giúp xử lý các biến thể URL ngoài ý muốn như tham số theo dõi, chữ hoa, dấu gạch chéo cuối."
  - q: "Canonical và chuyển hướng 301 khác nhau thế nào?"
    a: "Chuyển hướng 301 đưa người dùng và bot sang URL khác; trang cũ không còn hiển thị. Canonical giữ cả hai trang cho người dùng truy cập nhưng báo cho công cụ tìm kiếm trang nào là bản chính để lập chỉ mục."
  - q: "Có nên canonical tất cả trang phân trang về trang 1 không?"
    a: "Thường không nên. Trang 2, 3 có nội dung khác trang 1 (sản phẩm, bài viết khác). Nên để mỗi trang phân trang canonical về chính nó và đảm bảo liên kết đến các mục bên trong."
---

Một sản phẩm có thể truy cập qua nhiều URL: có và không có dấu gạch chéo cuối, có tham số màu sắc, có tham số theo dõi quảng cáo, nằm trong hai danh mục. Với người dùng không sao, nhưng với công cụ tìm kiếm đó là nhiều trang có nội dung gần như giống nhau. Google phải chọn một URL để hiển thị; nếu chọn sai, trang bạn muốn xếp hạng có thể không xuất hiện.

**Thẻ canonical** là cách báo cho công cụ tìm kiếm URL nào là bản chính. Bài này giải thích canonical là gì, Google dùng nó thế nào, khi nào cần, cách dùng cho từng trường hợp và 10 lỗi thường gặp.

## Canonical là gì

Canonical (URL chuẩn) là URL mà bạn muốn công cụ tìm kiếm coi là đại diện cho một nhóm trang trùng lặp hoặc gần trùng lặp. Khai báo bằng thẻ trong phần `<head>`:

```html
<link rel="canonical" href="https://tenmien.com/san-pham/ghe-van-phong-a1/" />
```

Có thể khai báo canonical bằng nhiều cách:

| Cách | Dùng khi |
|---|---|
| Thẻ `<link rel="canonical">` trong HTML | Trang HTML thông thường |
| HTTP header `Link: <...>; rel="canonical"` | File PDF, tài liệu không phải HTML |
| Sitemap XML | Tín hiệu yếu hơn, chỉ đưa URL chuẩn vào sitemap |
| Chuyển hướng 301 | Khi bản trùng không cần tồn tại |

## Google chọn canonical thế nào

Google gom các trang trùng lặp thành nhóm và chọn một URL chuẩn dựa trên nhiều tín hiệu:

- Thẻ canonical khai báo.
- Chuyển hướng.
- Liên kết nội bộ trỏ vào URL nào nhiều hơn.
- URL nào có trong sitemap.
- HTTPS ưu tiên hơn HTTP.
- Hreflang (với trang đa ngôn ngữ).

Nếu các tín hiệu mâu thuẫn (canonical trỏ A, liên kết nội bộ trỏ B, sitemap có C), Google có thể chọn URL khác khai báo. Trong Search Console, Kiểm tra URL hiển thị "Canonical do người dùng khai báo" và "Canonical do Google chọn".

## Khi nào cần canonical

| Tình huống | Ví dụ | Cách xử lý |
|---|---|---|
| Tham số theo dõi | `?utm_source=facebook`, `?fbclid=...` | Canonical về URL không tham số |
| Tham số lọc, sắp xếp | `?sort=price`, `?color=do` | Canonical về trang danh mục gốc (trừ khi muốn trang lọc xếp hạng riêng) |
| Sản phẩm trong nhiều danh mục | `/ghe/ghe-a1/` và `/van-phong/ghe-a1/` | Một URL chuẩn cho sản phẩm |
| Biến thể giao thức, www | `http://`, `www.` | Chuyển hướng 301 + canonical |
| Dấu gạch chéo cuối, chữ hoa | `/Dich-Vu`, `/dich-vu/` | Chuyển hướng + canonical |
| Phiên bản in, AMP cũ | `/bai-viet/x/print/` | Canonical về bản chính |
| Nội dung đăng lại trên website khác | Bài viết đăng lại trên nền tảng blog vệ tinh | Bản đăng lại canonical về bài gốc (nếu nền tảng cho phép) |

## Cách dùng đúng cho từng trường hợp

### Trang thường: canonical tự tham chiếu

Mỗi trang canonical về chính nó, URL tuyệt đối, đúng giao thức, đúng tên miền, đúng định dạng dấu gạch chéo:

```html
<link rel="canonical" href="https://tenmien.com/dich-vu/thiet-ke-website/" />
```

### Trang thương mại điện tử

- Sản phẩm có biến thể màu, kích thước dùng tham số: canonical về trang sản phẩm chính, trừ khi biến thể đủ khác biệt và có nhu cầu tìm kiếm riêng.
- Trang lọc: chọn một vài bộ lọc có nhu cầu tìm kiếm thật (ví dụ "giày chạy bộ nữ") làm trang riêng có canonical tự tham chiếu; các tổ hợp lọc còn lại canonical về danh mục hoặc chặn thu thập.
- Sản phẩm thuộc nhiều danh mục: dùng URL sản phẩm không chứa danh mục hoặc chọn một danh mục chính.

Xem [SEO trang danh mục thương mại điện tử](/bai-viet/seo-trang-danh-muc-thuong-mai-dien-tu/).

### Phân trang

Trang `/blog/page/2/` canonical về chính nó, không canonical về trang 1. Đảm bảo trang phân trang có liên kết thu thập được đến các bài.

### Đa ngôn ngữ

Mỗi phiên bản ngôn ngữ canonical về chính nó, kết hợp hreflang trỏ qua lại. Không canonical bản tiếng Anh về bản tiếng Việt. Xem [thiết kế website đa ngôn ngữ chuẩn SEO](/bai-viet/thiet-ke-website-da-ngon-ngu-chuan-seo/).

### Nội dung đăng lại (syndication)

Khi đăng lại bài trên nền tảng khác, nếu nền tảng hỗ trợ trường "canonical URL" (một số nền tảng blog cho phép), đặt về bài gốc. Nếu không, thêm liên kết rõ ràng về bài gốc. Lưu ý Google cho biết canonical liên tên miền vẫn chỉ là gợi ý.

### Next.js, Astro, framework hiện đại

Khai báo canonical trong metadata của từng route, tạo từ URL chuẩn của trang (không lấy từ URL request có tham số). Xem [SEO cho Next.js](/bai-viet/seo-cho-nextjs-ssr-ssg-metadata-sitemap/).

## 10 lỗi canonical thường gặp

| # | Lỗi | Hậu quả | Cách sửa |
|---|---|---|---|
| 1 | Mọi trang canonical về trang chủ | Google bỏ qua hoặc không lập chỉ mục trang con | Canonical tự tham chiếu |
| 2 | Canonical dùng URL tương đối sai | Trỏ đến URL không tồn tại | Dùng URL tuyệt đối |
| 3 | Canonical trỏ HTTP trong khi website HTTPS | Tín hiệu mâu thuẫn | Đúng giao thức |
| 4 | Canonical trỏ URL chuyển hướng hoặc 404 | Google bỏ qua | Trỏ URL cuối, trả 200 |
| 5 | Nhiều thẻ canonical trên một trang | Google có thể bỏ qua tất cả | Chỉ một thẻ (thường do theme + plugin cùng chèn) |
| 6 | Canonical đặt trong `<body>` | Không được đọc | Đặt trong `<head>` |
| 7 | Canonical kết hợp noindex | Tín hiệu mâu thuẫn | Chọn một: canonical về trang khác hoặc noindex |
| 8 | Canonical phân trang về trang 1 | Bài, sản phẩm ở trang sau khó được khám phá | Tự tham chiếu |
| 9 | Canonical bản dịch về bản gốc | Bản dịch không được lập chỉ mục | Tự tham chiếu + hreflang |
| 10 | Canonical khác URL trong sitemap, liên kết nội bộ | Google chọn URL khác | Đồng bộ mọi tín hiệu |

## Cách kiểm tra canonical

1. **Xem nguồn trang:** tìm `rel="canonical"`, đếm số lần xuất hiện.
2. **Search Console → Kiểm tra URL:** so canonical khai báo và canonical do Google chọn.
3. **Search Console → Trang (Lập chỉ mục):** xem các nhóm như "Trang trùng lặp, Google chọn trang chuẩn khác với người dùng", "Trang thay thế có thẻ chính tắc thích hợp".
4. **Công cụ crawl:** liệt kê canonical toàn site, tìm canonical trỏ 404, chuyển hướng, khác URL.

### Đọc các trạng thái trong báo cáo Trang

| Trạng thái | Ý nghĩa | Cần làm |
|---|---|---|
| Trang thay thế có thẻ chính tắc thích hợp | Trang này canonical về trang khác, Google đồng ý | Thường không cần làm gì |
| Trùng lặp, Google chọn trang chuẩn khác với người dùng | Google không đồng ý với canonical của bạn | Kiểm tra nội dung, liên kết, sitemap |
| Trùng lặp, người dùng chưa chọn trang chính tắc | Không có canonical, Google tự chọn | Thêm canonical |

Xem thêm [đã thu thập nhưng chưa lập chỉ mục](/bai-viet/da-thu-thap-du-lieu-chua-lap-chi-muc/).

## Khi Google chọn canonical khác ý bạn

Nguyên nhân thường gặp và cách xử lý:

- **Hai trang quá giống nhau:** nếu muốn cả hai được lập chỉ mục, làm nội dung khác biệt rõ; nếu không, gộp và chuyển hướng.
- **Liên kết nội bộ trỏ URL khác:** sửa menu, breadcrumb, bài viết trỏ URL chuẩn.
- **Sitemap chứa URL không chuẩn:** chỉ đưa URL chuẩn.
- **Trang chuẩn chậm, lỗi, ít nội dung hơn:** cải thiện trang chuẩn.
- **Nội dung bị sao chép sang website khác có uy tín cao hơn:** thêm tín hiệu tác giả, ngày đăng, liên hệ website kia.

## Canonical, noindex, robots.txt và chuyển hướng: chọn công cụ nào

| Mục tiêu | Công cụ phù hợp |
|---|---|
| Gộp tín hiệu nhiều URL về một, vẫn cho người dùng truy cập các URL | Canonical |
| Trang không còn cần, chuyển người dùng sang trang mới | Chuyển hướng 301 |
| Trang cho người dùng nhưng không muốn lập chỉ mục (trang cảm ơn, tìm kiếm nội bộ) | noindex |
| Không muốn bot tốn tài nguyên thu thập vùng URL vô hạn (tổ hợp lọc) | robots.txt (lưu ý: chặn thu thập thì Google không đọc được canonical, noindex trên trang đó) |

Xem [redirect 301, 302, 410: khi nào dùng loại nào](/bai-viet/redirect-301-302-410-khi-nao-dung/).

## Canonical trên WordPress và các plugin SEO

Phần lớn plugin SEO phổ biến tự thêm canonical tự tham chiếu cho mọi trang và cho phép đặt canonical tùy chỉnh trong phần cài đặt SEO của từng bài. Lưu ý:

- **Tắt canonical trùng** nếu theme cũng chèn thẻ (xem nguồn trang, đếm số thẻ).
- **Trang lưu trữ, tag, tác giả:** nếu mỏng, cân nhắc noindex thay vì canonical về trang khác.
- **Trang có tham số từ plugin lọc sản phẩm:** kiểm tra plugin lọc có tạo canonical đúng không; nhiều plugin để mỗi tổ hợp lọc canonical về chính nó, tạo hàng nghìn URL.
- **Khi đổi URL bài viết:** canonical tự cập nhật, nhưng vẫn cần chuyển hướng URL cũ.

## Canonical và nội dung gần trùng lặp

Canonical dành cho trang **trùng hoặc gần trùng**. Không dùng canonical để gộp hai trang có nội dung khác nhau chỉ vì cùng chủ đề; Google có thể bỏ qua. Ví dụ:

- "Thiết kế website nhà hàng" và "Thiết kế website khách sạn": nội dung khác, không canonical cho nhau. Nếu cả hai mỏng, viết lại cho khác biệt hoặc gộp thành một trang và chuyển hướng.
- Trang dịch vụ ở 20 tỉnh chỉ đổi tên tỉnh: gần trùng. Nên làm nội dung riêng cho tỉnh thật sự có hoạt động, hoặc gộp về một trang khu vực.

Khi hai bài cùng nhắm một từ khóa, vấn đề là ăn thịt từ khóa, không chỉ là canonical. Xem [keyword cannibalization](/bai-viet/keyword-cannibalization-an-thit-tu-khoa/).

## Ví dụ: website nội thất có 3.000 URL trùng

Một website nội thất có 400 sản phẩm nhưng Search Console báo hơn 3.000 URL được phát hiện. Nguyên nhân: sản phẩm nằm trong URL danh mục (mỗi sản phẩm thuộc 2–3 danh mục), bộ lọc màu, chất liệu, sắp xếp tạo URL tham số, theme và plugin SEO cùng chèn canonical.

Cách xử lý:

1. Đổi URL sản phẩm về dạng `/san-pham/ten-san-pham/`, chuyển hướng 301 URL cũ.
2. Bỏ thẻ canonical trùng, chỉ giữ thẻ do plugin SEO tạo.
3. Chọn 12 trang lọc có nhu cầu tìm kiếm (ví dụ "sofa da", "bàn ăn gỗ tự nhiên") làm trang riêng; tổ hợp lọc khác canonical về danh mục và không có trong sitemap.
4. Cập nhật liên kết nội bộ, sitemap chỉ chứa URL chuẩn.

Sau vài tuần, số trang trùng lặp trong báo cáo giảm, các trang sản phẩm được Google chọn đúng URL chuẩn.

## Tóm tắt những điểm chính

1. Canonical cho công cụ tìm kiếm biết URL nào là bản chính trong nhóm trang trùng lặp.
2. Canonical là gợi ý; Google xem xét cùng chuyển hướng, liên kết nội bộ, sitemap, HTTPS.
3. Mỗi trang nên canonical tự tham chiếu bằng URL tuyệt đối, một thẻ duy nhất trong `<head>`.
4. Phân trang, bản dịch không canonical về trang khác; trang lọc, tham số canonical về trang gốc.
5. Kiểm tra bằng Kiểm tra URL và báo cáo Trang trong Search Console, đồng bộ mọi tín hiệu.

## Làm cùng Tấn Phát Digital

Lỗi canonical thường nằm sâu trong theme, plugin hoặc cách framework tạo URL. [Dịch vụ SEO website của Tấn Phát Digital](https://tanphatdigital.com/vi/services/seo-website) kiểm tra canonical, chuyển hướng, lập chỉ mục trong [audit SEO](/bai-viet/audit-seo-website/) và sửa trực tiếp trên website WordPress, Next.js.
