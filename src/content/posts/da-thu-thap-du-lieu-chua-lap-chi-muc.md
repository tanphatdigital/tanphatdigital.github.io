---
title: "Xử lý lỗi \"Đã thu thập dữ liệu – hiện chưa được lập chỉ mục\" trong Google Search Console"
seoTitle: "Lỗi Đã thu thập dữ liệu nhưng chưa lập chỉ mục: nguyên nhân và cách xử lý"
description: "Vì sao Google đã crawl trang nhưng không index, cách phân loại URL bị ảnh hưởng và quy trình xử lý theo từng nhóm nguyên nhân, từ kinh nghiệm audit hơn 400 URL."
pubDate: 2026-12-03
category: seo
tags: ["Google Search Console", "Lập chỉ mục", "Technical SEO"]
service: seo
cover: { id: 185576, slug: "analytics-text-185576", alt: "Màn hình phân tích dữ liệu truy cập website" }
faq:
  - q: "Bấm 'Yêu cầu lập chỉ mục' nhiều lần có giúp được index không?"
    a: "Hiếm khi. Nếu Google đã crawl mà không index, vấn đề nằm ở chất lượng hoặc giá trị của trang. Yêu cầu lại nhiều lần không thay đổi đánh giá đó."
  - q: "Trạng thái này khác gì 'Đã phát hiện – hiện chưa được lập chỉ mục'?"
    a: "'Đã phát hiện' nghĩa là Google biết URL nhưng chưa crawl, thường do ngân sách crawl hoặc server chậm. 'Đã thu thập dữ liệu' nghĩa là Google đã đọc trang rồi và quyết định chưa đưa vào chỉ mục."
  - q: "Có nên xóa các trang không được index?"
    a: "Chỉ xóa hoặc noindex trang thực sự không có giá trị. Trang quan trọng thì nên cải thiện nội dung và tăng liên kết nội bộ trỏ tới."
---

Trong báo cáo **Trang** của Google Search Console, trạng thái *"Đã thu thập dữ liệu – hiện chưa được lập chỉ mục"* (Crawled – currently not indexed) thường khiến chủ website lo lắng. Khi audit website Tấn Phát Digital, chúng tôi từng có hơn 400 URL nằm trong nhóm này. Bài viết tổng hợp cách chúng tôi phân loại và xử lý.

## Trạng thái này nghĩa là gì

Google đã ghé thăm và đọc trang, nhưng quyết định **chưa đưa vào chỉ mục**. Đây không phải lỗi kỹ thuật như 404 hay bị chặn bởi robots.txt. Đây là **quyết định về chất lượng và mức độ cần thiết**: Google cho rằng trang chưa đủ giá trị để hiển thị, hoặc trùng lặp với trang khác.

Một vài trang nằm trong nhóm này là bình thường với mọi website. Nó chỉ đáng lo khi chiếm tỉ lệ lớn, hoặc khi các trang quan trọng như trang dịch vụ, trang sản phẩm nằm trong đó.

## Bước 1: Xuất danh sách và phân nhóm

Đừng xử lý từng URL. Xuất toàn bộ danh sách ra bảng tính, rồi phân nhóm theo mẫu URL. Các nhóm chúng tôi hay gặp:

| Nhóm URL | Ví dụ | Hướng xử lý thường gặp |
|---|---|---|
| Trang phân trang, lọc, sắp xếp | `/blog/page/7`, `?sort=price` | Để nguyên hoặc canonical |
| Trang tag, tác giả, lưu trữ | `/tag/seo-2`, `/author/admin` | Noindex nếu nội dung mỏng |
| Biến thể URL | `http://`, có/không `www`, dấu `/` cuối | Redirect 301 về bản chuẩn |
| Bài viết mỏng hoặc trùng ý | Nhiều bài cùng chủ đề, cùng từ khóa | Gộp bài, redirect 301 |
| Trang quan trọng | Trang dịch vụ, sản phẩm chủ lực | Cải thiện nội dung, tăng internal link |
| File, tài nguyên | `.pdf`, `/feed/`, URL ảnh | Thường bỏ qua |

## Bước 2: Xử lý theo từng nhóm nguyên nhân

### Trang mỏng hoặc trùng lặp nội dung

Đây là nguyên nhân phổ biến nhất. Ví dụ: 5 bài viết cùng nói về "chi phí thiết kế website", mỗi bài 500 chữ với ý gần giống nhau. Google chỉ cần một bài.

**Cách xử lý:** gộp các bài thành một bài đầy đủ nhất, giữ URL có nhiều traffic và backlink nhất, redirect 301 các URL còn lại về đó.

### Trang quan trọng nhưng ít tín hiệu

Trang dịch vụ mới, trang chỉ có vài liên kết trỏ tới, hoặc nằm sâu 4–5 cú click từ trang chủ. Google không thấy trang này quan trọng.

**Cách xử lý:**

- Thêm liên kết nội bộ từ các trang có traffic (trang chủ, bài viết đang xếp hạng). Xem cách làm trong bài [internal link và cấu trúc silo](/bai-viet/internal-link-cau-truc-silo/).
- Bổ sung nội dung độc nhất: quy trình, bảng giá, dự án thực tế, câu hỏi thường gặp.
- Đảm bảo URL có trong sitemap và không bị canonical sang trang khác.

### Trang được tạo tự động

Các website có tính năng tạo trang hàng loạt (mỗi khu vực một trang, mỗi ngành một trang) với nội dung chỉ đổi tên địa danh. Đây là dạng dễ bị Google bỏ qua nhất.

**Cách xử lý:** chỉ giữ những trang có nội dung khác biệt thực sự. Phần còn lại noindex hoặc gộp lại.

### Vấn đề kỹ thuật làm Google thấy trang rỗng

Website dựng bằng JavaScript phía client (React thuần, một số page builder) có thể trả về HTML gần như trống. Google phải render JavaScript mới thấy nội dung, và đôi khi việc này thất bại hoặc bị trì hoãn.

**Cách kiểm tra:** dùng công cụ **Kiểm tra URL → Xem trang đã thu thập dữ liệu → HTML**. Nếu không thấy nội dung chính trong HTML, cần chuyển sang render phía server hoặc dựng tĩnh. Với Next.js, xem [SEO cho Next.js](/bai-viet/seo-cho-nextjs-ssr-ssg-metadata-sitemap/).

## Bước 3: Dọn sitemap

Sitemap chỉ nên chứa URL bạn **muốn** được index: trả về mã 200, không bị noindex, là bản canonical. Sitemap lẫn URL rác khiến Google tốn công crawl và đánh giá thấp chất lượng chung của website.

## Bước 4: Xác thực và theo dõi

Sau khi xử lý xong một nhóm, bấm **Xác thực bản sửa lỗi** trong Search Console. Quá trình xác thực có thể mất vài tuần. Theo dõi hai số liệu:

- Số trang được lập chỉ mục tăng ở nhóm trang quan trọng.
- Tổng số URL trong nhóm "chưa lập chỉ mục" giảm. Một phần URL sẽ chuyển sang trạng thái "Đã loại trừ bằng thẻ noindex" hoặc "Trang có chuyển hướng". Đó là kết quả đúng mong muốn.

## Điều chúng tôi học được

Mục tiêu không phải đưa **mọi** URL vào chỉ mục. Mục tiêu là để chỉ mục của bạn chỉ chứa những trang có giá trị. Một website 80 trang tốt, tất cả đều được index, thường mạnh hơn một website 400 trang mà một nửa bị Google bỏ qua.

Nếu báo cáo lập chỉ mục của bạn có hàng trăm URL như vậy và bạn không chắc nên bắt đầu từ đâu, [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website) của Tấn Phát Digital có hạng mục audit lập chỉ mục theo đúng quy trình trên.
