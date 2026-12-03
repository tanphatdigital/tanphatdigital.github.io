---
title: "Core Web Vitals: cách đo và tối ưu LCP, INP, CLS cho website doanh nghiệp"
description: "Giải thích 3 chỉ số Core Web Vitals, ngưỡng đạt chuẩn, cách đọc dữ liệu thật trong Search Console, tìm nguyên nhân và các cách tối ưu hiệu quả nhất cho từng chỉ số, theo từng nền tảng."
pubDate: 2026-12-03
category: seo
tags: ["Core Web Vitals", "Tốc độ website", "Technical SEO"]
mainKeyword: "Core Web Vitals"
secondaryKeywords: ["LCP là gì", "INP là gì", "CLS là gì", "tối ưu Core Web Vitals", "PageSpeed Insights", "trải nghiệm trang", "tốc độ website SEO"]
service: seo
cover: { id: 12969403, slug: "close-up-shot-of-a-laptop-computer-12969403", alt: "Laptop hiển thị biểu đồ phân tích hiệu suất website" }
faq:
  - q: "PageSpeed Insights báo điểm thấp nhưng Search Console báo đạt, tin cái nào?"
    a: "Tin dữ liệu thực tế (field data) trong Search Console và phần dữ liệu người dùng thực của PageSpeed Insights. Điểm Lighthouse là phép đo mô phỏng, chỉ dùng để tìm nguyên nhân."
  - q: "Sửa xong bao lâu thì Search Console cập nhật?"
    a: "Dữ liệu Core Web Vitals tính trên khoảng 28 ngày gần nhất, nên thường mất khoảng 4 tuần để thấy thay đổi đầy đủ."
  - q: "Core Web Vitals có quyết định thứ hạng không?"
    a: "Đây là một tín hiệu trong nhóm trải nghiệm trang. Nó hiếm khi đưa một trang nội dung yếu lên top, nhưng có thể là yếu tố phân định giữa các trang có chất lượng tương đương, và ảnh hưởng rõ đến chuyển đổi."
  - q: "Website ít truy cập không có dữ liệu Core Web Vitals thì sao?"
    a: "Khi không đủ dữ liệu người dùng thật, Search Console không hiển thị báo cáo. Khi đó dùng dữ liệu mô phỏng của Lighthouse làm hướng dẫn và tự đo bằng thư viện web-vitals gửi về GA4."
---

Core Web Vitals là bộ ba chỉ số Google dùng để đo trải nghiệm thực tế của người dùng trên trang web: trang hiện nội dung chính có nhanh không, phản hồi khi bấm có mượt không, bố cục có nhảy lung tung không. Đây là một phần của tín hiệu trải nghiệm trang trong xếp hạng, và quan trọng hơn, ảnh hưởng trực tiếp đến việc khách ở lại hay rời đi.

Bài này giải thích từng chỉ số **Core Web Vitals**, cách đo đúng, cách đọc báo cáo, và các cách tối ưu theo thứ tự hiệu quả, áp dụng cho website WordPress, Next.js và website tự xây.

## Ba chỉ số và ngưỡng

| Chỉ số | Đo gì | Tốt | Cần cải thiện | Kém |
|---|---|---|---|---|
| **LCP** – Largest Contentful Paint | Thời gian phần tử nội dung lớn nhất trong màn hình đầu hiển thị | ≤ 2,5 giây | 2,5–4 giây | > 4 giây |
| **INP** – Interaction to Next Paint | Độ trễ từ khi người dùng tương tác (bấm, chạm, gõ) đến khi trang phản hồi trên màn hình | ≤ 200 ms | 200–500 ms | > 500 ms |
| **CLS** – Cumulative Layout Shift | Mức độ bố cục dịch chuyển bất ngờ | ≤ 0,1 | 0,1–0,25 | > 0,25 |

INP đã thay thế FID (First Input Delay) từ năm 2024. INP khắt khe hơn vì đo mọi tương tác trong suốt phiên, không chỉ lần đầu.

**Cách đánh giá:** một URL hoặc nhóm URL đạt "Tốt" khi **phân vị 75** của cả ba chỉ số đều đạt ngưỡng Tốt, nghĩa là ít nhất 75% lượt truy cập có trải nghiệm tốt. Đánh giá tách riêng cho di động và máy tính.

## Dữ liệu thật và dữ liệu mô phỏng

Đây là điểm nhiều doanh nghiệp và cả đơn vị làm web hiểu sai.

| | Dữ liệu thật (field) | Dữ liệu mô phỏng (lab) |
|---|---|---|
| Nguồn | Người dùng Chrome thật (báo cáo CrUX) | Lighthouse chạy trong môi trường giả lập |
| Xem ở đâu | Search Console, phần trên của PageSpeed Insights | Điểm số và phần chẩn đoán của PageSpeed Insights, Chrome DevTools |
| Phản ánh | Thiết bị, mạng, hành vi thật trong 28 ngày | Một lần tải trong điều kiện cố định |
| Dùng để | Đánh giá, báo cáo, nghiệm thu | Tìm nguyên nhân, kiểm tra nhanh sau khi sửa |
| Có INP không | Có | Không (dùng Total Blocking Time thay thế gần đúng) |

**Điểm PageSpeed 90 hay 100 không phải mục tiêu.** Mục tiêu là dữ liệu thật đạt Tốt. Một trang có điểm mô phỏng 70 vẫn có thể đạt Core Web Vitals thật, và ngược lại.

## Cách đo

### Search Console: báo cáo Core Web Vitals

- Vào mục Trải nghiệm → Chỉ số Web quan trọng.
- Xem riêng Di động và Máy tính.
- Google nhóm các URL tương tự (cùng mẫu trang) và báo trạng thái theo nhóm. Bấm vào vấn đề để xem URL ví dụ.
- Sau khi sửa, bấm "Xác thực bản sửa lỗi" để Google theo dõi trong 28 ngày.

### PageSpeed Insights

- Phần trên: dữ liệu thật của URL đó (nếu đủ lượt truy cập) hoặc của toàn nguồn gốc.
- Phần dưới: điểm Lighthouse và danh sách chẩn đoán, chỉ ra phần tử LCP, script chặn, ảnh chưa tối ưu, phần tử gây dịch chuyển.

### Chrome DevTools

- Tab Performance: ghi lại quá trình tải và tương tác, xem từng tác vụ dài trên luồng chính, nguyên nhân INP kém.
- Mô phỏng mạng chậm, CPU chậm để gần với điện thoại tầm trung.

### Tự đo bằng thư viện web-vitals

Với website ít truy cập (không có dữ liệu CrUX) hoặc muốn phân tích sâu theo trang, thiết bị, dùng thư viện `web-vitals` của Google để gửi số đo của người dùng thật về GA4 hoặc hệ thống riêng.

```js
import { onLCP, onINP, onCLS } from 'web-vitals';

function send({ name, value, id }) {
  gtag('event', name, { value: Math.round(name === 'CLS' ? value * 1000 : value), metric_id: id });
}
onLCP(send); onINP(send); onCLS(send);
```

## Tối ưu LCP

LCP thường là chỉ số kém nhất trên website Việt Nam, nhất là trên di động. Phần tử LCP thường là ảnh banner, ảnh sản phẩm, hoặc khối chữ tiêu đề lớn.

LCP gồm bốn phần, cần biết phần nào chiếm nhiều thời gian:

| Thành phần | Nghĩa | Nguyên nhân chậm |
|---|---|---|
| Thời gian máy chủ phản hồi (TTFB) | Từ yêu cầu đến byte đầu tiên | Hosting yếu, không cache, truy vấn chậm |
| Trễ tải tài nguyên | Từ TTFB đến khi trình duyệt bắt đầu tải ảnh LCP | Ảnh được phát hiện muộn (nằm trong CSS, JavaScript, bị lazy load) |
| Thời gian tải tài nguyên | Tải ảnh LCP | Ảnh nặng, sai kích thước |
| Trễ hiển thị | Từ khi tải xong đến khi hiện | CSS, JavaScript chặn hiển thị, font |

### Các cách hiệu quả nhất

1. **Giảm TTFB:** cache trang, CDN, hosting đủ mạnh, tối ưu truy vấn. Xem [chọn hosting, VPS](/bai-viet/chon-hosting-vps-cho-website-doanh-nghiep/).
2. **Cho trình duyệt biết ảnh LCP sớm:** dùng thẻ `<img>` trong HTML (không làm ảnh nền CSS), thêm `fetchpriority="high"`, **không** dùng `loading="lazy"` cho ảnh này.
3. **Giảm dung lượng ảnh:** đúng kích thước hiển thị, WebP hoặc AVIF, `srcset` để điện thoại tải ảnh nhỏ.
4. **Bỏ slider ở màn hình đầu:** slider thường tải nhiều ảnh, chờ JavaScript mới hiển thị.
5. **Giảm CSS, JavaScript chặn hiển thị:** CSS quan trọng nhúng trực tiếp, phần còn lại tải sau; script không cần thiết dùng `defer`.
6. **Font:** tải trước font chính, `font-display: swap`, ít biến thể.
7. **Kết xuất phía máy chủ hoặc tạo trang tĩnh:** nội dung chính có sẵn trong HTML, không chờ JavaScript.

```html
<img src="/hero-800.webp"
     srcset="/hero-480.webp 480w, /hero-800.webp 800w, /hero-1600.webp 1600w"
     sizes="(max-width: 768px) 100vw, 800px"
     width="800" height="450"
     fetchpriority="high" alt="Đội ngũ kỹ thuật đang lắp đặt hệ thống">
```

## Tối ưu INP

INP kém khi luồng chính của trình duyệt bận xử lý JavaScript, nên không phản hồi kịp khi người dùng bấm. Trên điện thoại tầm trung, vấn đề rõ hơn nhiều so với máy tính.

### Nguyên nhân phổ biến

- Quá nhiều script bên thứ ba: chat trực tuyến, nút mạng xã hội, nhiều pixel quảng cáo, Tag Manager với hàng chục thẻ.
- Thư viện JavaScript lớn tải cho mọi trang (slider, hiệu ứng, jQuery cho vài tác vụ nhỏ).
- Xử lý sự kiện nặng: bấm nút lọc rồi tính toán, vẽ lại cả danh sách lớn.
- Hydration nặng trên website React, Next.js.
- Menu, popup dùng hiệu ứng tốn tài nguyên.

### Cách tối ưu

1. **Rà soát script bên thứ ba:** gỡ thứ không dùng, gộp trùng, trì hoãn tải sau khi trang hiển thị hoặc sau tương tác đầu.
2. **Chia nhỏ tác vụ dài:** tác vụ trên 50 ms chặn luồng chính. Tách xử lý, nhường luồng chính cho trình duyệt cập nhật giao diện trước.
3. **Phản hồi giao diện trước, xử lý sau:** khi bấm nút, hiện trạng thái đang xử lý ngay, phần tính toán nặng làm sau.
4. **Giảm kích thước DOM:** trang có hàng nghìn phần tử làm mọi cập nhật chậm.
5. **Với React, Next.js:** dùng Server Components cho phần tĩnh, chỉ gửi JavaScript cho phần tương tác; tránh render lại không cần thiết; tải trễ thành phần nặng.
6. **Kiểm tra bằng DevTools:** ghi lại tương tác chậm, xem hàm nào chiếm thời gian.

## Tối ưu CLS

CLS là chỉ số dễ sửa nhất nhưng hay bị bỏ qua. Ví dụ quen thuộc: đang định bấm nút thì banner hiện ra phía trên, nút bị đẩy xuống, bấm nhầm.

### Nguyên nhân và cách sửa

| Nguyên nhân | Cách sửa |
|---|---|
| Ảnh, video không khai báo kích thước | Thêm `width`, `height` hoặc CSS `aspect-ratio` |
| Banner thông báo, quảng cáo chèn trên nội dung | Giữ chỗ cố định, hoặc hiển thị đè (overlay) thay vì đẩy nội dung |
| Font thay đổi khi tải xong làm chữ đổi kích thước | Font dự phòng có kích thước tương đương, `size-adjust`, tải trước font |
| Nội dung tải động (đánh giá, sản phẩm gợi ý) | Khung giữ chỗ với chiều cao dự kiến |
| Thanh cookie, popup đẩy nội dung | Đặt cố định ở đáy hoặc dạng overlay |
| Hiệu ứng thay đổi `top`, `height` | Dùng `transform` cho hiệu ứng |

## Tối ưu theo nền tảng

### WordPress

- Theme nhẹ thay cho theme đa năng.
- Gỡ plugin thừa, đặc biệt slider, popup, hiệu ứng.
- Cache trang, cache đối tượng, CDN.
- Plugin tối ưu ảnh tự chuyển WebP, tạo nhiều kích thước.
- Tắt tải CSS, JavaScript của plugin trên trang không dùng.

Xem [thiết kế website WordPress chuẩn SEO](/bai-viet/thiet-ke-website-wordpress-chuan-seo/).

### Next.js

- Dùng thành phần Image với `priority` cho ảnh LCP.
- Tạo trang tĩnh hoặc ISR cho trang nội dung.
- Server Components, giảm `"use client"` không cần thiết.
- `next/font` để tự lưu font và tránh dịch chuyển bố cục.
- Script bên thứ ba qua thành phần Script với chiến lược tải phù hợp.

Xem [SEO cho Next.js](/bai-viet/seo-cho-nextjs-ssr-ssg-metadata-sitemap/).

### Website bán hàng

Trang danh mục nhiều ảnh, bộ lọc nặng JavaScript. Ưu tiên ảnh đầu tiên, lazy load phần dưới, xử lý bộ lọc nhẹ. Xem [website thương mại điện tử chuẩn SEO](/bai-viet/thiet-ke-website-thuong-mai-dien-tu-chuan-seo/).

## Quy trình tối ưu cho doanh nghiệp

1. **Đo hiện trạng** bằng Search Console theo nhóm trang, di động trước.
2. **Chọn nhóm trang quan trọng** (dịch vụ, sản phẩm, landing page quảng cáo) để ưu tiên.
3. **Chẩn đoán** bằng PageSpeed Insights, DevTools trên vài URL đại diện.
4. **Sửa theo thứ tự tác động/công sức:** ảnh LCP, script bên thứ ba, cache, kích thước ảnh cho CLS, rồi đến phần cần lập trình sâu.
5. **Kiểm tra lại** bằng dữ liệu mô phỏng ngay sau khi sửa.
6. **Xác thực trong Search Console**, chờ khoảng 28 ngày.
7. **Duy trì:** kiểm tra hằng tháng, có quy tắc khi thêm script, plugin mới.

## Ví dụ: chẩn đoán một trang dịch vụ chậm

Trang dịch vụ của một công ty vệ sinh công nghiệp có LCP trên di động khoảng 4,8 giây, CLS 0,3, INP khoảng 350 ms theo dữ liệu thật.

**Chẩn đoán bằng PageSpeed Insights và DevTools:**

- Phần tử LCP là ảnh nền đội ngũ nhân viên, khai báo bằng CSS `background-image`, dung lượng hơn 1 MB. Trình duyệt chỉ phát hiện ảnh sau khi tải xong CSS.
- Thời gian máy chủ phản hồi gần 1,5 giây vì không có cache trang.
- Một thanh khuyến mãi tải bằng JavaScript chèn lên đầu trang sau 1 giây, đẩy toàn bộ nội dung xuống, là nguyên nhân chính của CLS.
- Bốn script bên thứ ba (chat, hai pixel quảng cáo, công cụ ghi phiên) chạy ngay khi tải, chiếm luồng chính khi người dùng bấm menu.

**Xử lý:**

1. Chuyển ảnh đầu trang thành thẻ `<img>` với `fetchpriority="high"`, nén WebP, tạo bản nhỏ cho di động.
2. Bật cache trang và CDN.
3. Giữ chỗ cố định cho thanh khuyến mãi trong HTML.
4. Gỡ công cụ ghi phiên không còn ai xem, trì hoãn chat đến sau tương tác đầu tiên.

Sau khoảng bốn tuần, báo cáo trong Search Console chuyển nhóm trang dịch vụ sang Tốt cả ba chỉ số. Không cần thay đổi giao diện người dùng nhìn thấy.

## Core Web Vitals và kinh doanh

- **Quảng cáo:** trang đích chậm làm người bấm quảng cáo rời đi trước khi thấy nội dung, lãng phí ngân sách.
- **Chuyển đổi:** người dùng di động ít kiên nhẫn; bố cục nhảy làm bấm nhầm, khó chịu.
- **SEO:** khi nội dung tương đương, trải nghiệm tốt hơn có thể tạo khác biệt.

Đo tỉ lệ chuyển đổi trong GA4 trước và sau tối ưu để thấy tác động thực tế.

## Lỗi thường gặp

1. Chỉ nhìn điểm PageSpeed, bỏ qua dữ liệu thật.
2. Lazy load cả ảnh LCP.
3. Đo trên máy tính văn phòng mạng nhanh, quên di động.
4. Cài thêm plugin "tăng tốc" chồng lên nhau gây xung đột.
5. Tối ưu xong rồi thêm script quảng cáo mới, tốc độ giảm lại.
6. Mong kết quả trong Search Console ngay ngày hôm sau.

## Làm cùng Tấn Phát Digital

Mọi website do Tấn Phát Digital thiết kế được nghiệm thu bằng Core Web Vitals trên di động trước khi bàn giao. Với website đang chậm, [dịch vụ tối ưu tốc độ website](https://tanphatdigital.com/vi/services/dich-vu-toi-uu-toc-do-website) đo bằng dữ liệu thật, báo cáo nguyên nhân và kế hoạch sửa, nghiệm thu qua Search Console. Tốc độ cũng là một hạng mục trong [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website). Xem thêm [dịch vụ tối ưu tốc độ website](/bai-viet/dich-vu-toi-uu-toc-do-website/) và [thiết kế website mobile-first](/bai-viet/thiet-ke-website-mobile-first/).
