---
title: "Core Web Vitals: cách đo và tối ưu LCP, INP, CLS cho website doanh nghiệp"
description: "Giải thích 3 chỉ số Core Web Vitals, ngưỡng đạt chuẩn, cách đọc dữ liệu thật trong Search Console và những cách tối ưu hiệu quả nhất cho từng chỉ số."
pubDate: 2026-12-03
category: seo
tags: ["Core Web Vitals", "Tốc độ website", "Technical SEO"]
service: seo
cover: { id: 12969403, slug: "close-up-shot-of-a-laptop-computer-12969403", alt: "Laptop hiển thị biểu đồ phân tích hiệu suất website" }
faq:
  - q: "PageSpeed Insights báo điểm thấp nhưng Search Console báo đạt, tin cái nào?"
    a: "Tin dữ liệu thực tế (field data) trong Search Console và phần 'Khám phá trải nghiệm của người dùng thực' của PageSpeed Insights. Điểm Lighthouse là phép đo mô phỏng, chỉ dùng để tìm nguyên nhân."
  - q: "Sửa xong bao lâu thì Search Console cập nhật?"
    a: "Dữ liệu Core Web Vitals lấy trung bình trượt 28 ngày, nên thường mất khoảng 4 tuần để thấy thay đổi đầy đủ."
  - q: "Core Web Vitals có quyết định thứ hạng không?"
    a: "Đây là một tín hiệu trong nhóm trải nghiệm trang. Nó hiếm khi đưa một trang nội dung yếu lên top, nhưng có thể là yếu tố phân định giữa các trang có chất lượng tương đương."
---

Core Web Vitals là bộ ba chỉ số Google dùng để đo trải nghiệm người dùng thật trên website: trang hiện ra nhanh không, bấm vào có phản hồi ngay không, và bố cục có bị nhảy lung tung không. Bài này giải thích từng chỉ số, cách đo đúng, và những việc nên làm trước để cải thiện.

## Ba chỉ số và ngưỡng đạt chuẩn

| Chỉ số | Đo cái gì | Tốt | Cần cải thiện | Kém |
|---|---|---|---|---|
| **LCP** (Largest Contentful Paint) | Thời gian hiện phần nội dung lớn nhất | ≤ 2,5 giây | 2,5 – 4 giây | > 4 giây |
| **INP** (Interaction to Next Paint) | Độ trễ khi người dùng tương tác | ≤ 200 ms | 200 – 500 ms | > 500 ms |
| **CLS** (Cumulative Layout Shift) | Mức độ bố cục bị xê dịch | ≤ 0,1 | 0,1 – 0,25 | > 0,25 |

Google đánh giá theo **phân vị 75**: một URL đạt chuẩn khi ít nhất 75% lượt truy cập thật có chỉ số nằm trong vùng "Tốt". INP đã thay thế FID từ tháng 3/2024, nên nếu tài liệu bạn đọc còn nhắc FID thì đó là thông tin cũ.

## Đo đúng cách: dữ liệu thật và dữ liệu mô phỏng

Có hai loại dữ liệu, và nhầm lẫn giữa chúng là sai lầm phổ biến nhất.

- **Dữ liệu thật (field data):** lấy từ trình duyệt Chrome của người dùng thật, tổng hợp trong báo cáo Chrome UX Report. Đây là dữ liệu Google dùng để đánh giá. Xem ở **Search Console → Hiệu quả trang → Chỉ số Core Web Vitals**, hoặc phần đầu kết quả PageSpeed Insights.
- **Dữ liệu mô phỏng (lab data):** điểm Lighthouse, chạy trên một thiết bị giả lập. Dùng để tìm nguyên nhân và kiểm tra sau khi sửa, không phải để báo cáo.

Website ít truy cập có thể không đủ dữ liệu thật. Khi đó Search Console gộp URL theo nhóm trang tương tự, hoặc không hiển thị gì. Lúc này hãy dựa vào Lighthouse và tab Performance của Chrome DevTools.

## Tối ưu LCP

Phần tử LCP thường là ảnh banner đầu trang hoặc tiêu đề lớn. Thời gian LCP gồm 4 phần: thời gian server phản hồi, thời gian chờ trước khi tải tài nguyên, thời gian tải tài nguyên, và thời gian hiển thị. Tối ưu theo thứ tự:

1. **Giảm thời gian phản hồi server (TTFB).** Bật cache trang, dùng CDN, chọn hosting gần người dùng Việt Nam. Website WordPress không có cache thường mất 1–2 giây chỉ ở bước này.
2. **Đừng lazy-load ảnh đầu trang.** Ảnh banner cần `loading="eager"` và `fetchpriority="high"`. Lỗi lazy-load toàn bộ ảnh rất hay gặp ở các theme WordPress.
3. **Nén và đổi định dạng ảnh.** Dùng WebP hoặc AVIF, đặt kích thước đúng với khung hiển thị, dùng `srcset` cho màn hình di động.
4. **Giảm tài nguyên chặn hiển thị.** CSS quan trọng đặt inline, font dùng `font-display: swap`, script không cần thiết thêm `defer`.
5. **Đừng để banner phụ thuộc JavaScript.** Slider dựng bằng JS khiến ảnh chỉ xuất hiện sau khi script chạy xong.

## Tối ưu INP

INP kém gần như luôn do JavaScript chiếm luồng chính quá lâu. Nguyên nhân thường gặp:

- **Quá nhiều script bên thứ ba:** chat widget, pixel quảng cáo, heatmap, popup. Mỗi thứ đều tốn tài nguyên. Hãy rà soát và bỏ những gì không còn dùng, tải phần còn lại sau khi trang đã tương tác được.
- **Page builder nặng** sinh hàng nghìn phần tử DOM. DOM càng lớn, mỗi lần cập nhật giao diện càng chậm.
- **Xử lý sự kiện nặng:** lọc sản phẩm, tính giá, kiểm tra form chạy đồng bộ. Hãy chia nhỏ tác vụ, cập nhật giao diện trước rồi xử lý sau.

Công cụ chẩn đoán tốt nhất là tab **Performance** trong Chrome DevTools: ghi lại một lần bấm, tìm các tác vụ dài hơn 50 ms.

## Tối ưu CLS

CLS là chỉ số dễ sửa nhất vì nguyên nhân rõ ràng:

- **Ảnh và video không khai báo kích thước.** Luôn đặt `width`, `height` hoặc `aspect-ratio`.
- **Banner, thông báo cookie chèn đẩy nội dung xuống.** Hãy giữ chỗ trước hoặc hiển thị dạng nổi (overlay).
- **Font web làm chữ đổi kích thước khi tải xong.** Dùng `size-adjust` hoặc chọn font dự phòng có số đo gần giống.
- **Quảng cáo, nhúng mạng xã hội** không có khung cố định.

## Quy trình làm việc chúng tôi áp dụng

1. Mở Search Console, xác định **nhóm URL** đang kém và chỉ số nào kém. Sửa theo nhóm template, không sửa từng trang.
2. Chạy Lighthouse và DevTools trên một URL đại diện để tìm nguyên nhân.
3. Sửa ở cấp template: một thay đổi ở template sản phẩm sẽ cải thiện hàng trăm URL.
4. Kiểm tra lại bằng Lighthouse, rồi bấm **Xác thực bản sửa lỗi** trong Search Console.
5. Theo dõi 28 ngày để thấy dữ liệu thật thay đổi.

Với website mới, cách rẻ nhất là xây đúng từ đầu. Đây là lý do chúng tôi ưu tiên Next.js cho các dự án cần tốc độ, xem thêm [so sánh Next.js và WordPress](/bai-viet/nextjs-hay-wordpress-cho-website-doanh-nghiep/). Với website đang chạy, tối ưu Core Web Vitals nên là một hạng mục trong [checklist bảo trì hằng tháng](/bai-viet/checklist-bao-tri-website-hang-thang/). Nếu website của bạn đang có nhiều URL bị đánh giá "Kém", đây là phần việc nằm trong gói [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website) của Tấn Phát Digital.
