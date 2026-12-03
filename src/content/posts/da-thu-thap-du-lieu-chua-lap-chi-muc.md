---
title: "Đã thu thập – hiện chưa được lập chỉ mục: nguyên nhân và cách xử lý từng bước"
description: "Giải thích trạng thái 'Đã thu thập dữ liệu – hiện chưa được lập chỉ mục' trong Search Console, phân biệt với 'Đã phát hiện', cách chẩn đoán theo nhóm URL và quy trình xử lý ưu tiên."
pubDate: 2026-12-03
category: seo
tags: ["Search Console", "Lập chỉ mục", "Technical SEO"]
mainKeyword: "đã thu thập dữ liệu hiện chưa được lập chỉ mục"
secondaryKeywords: ["crawled currently not indexed", "trang không được index", "lập chỉ mục Google", "báo cáo lập chỉ mục trang", "yêu cầu lập chỉ mục", "website không lên Google"]
service: seo
cover: { id: 185576, slug: "analytics-text-185576", alt: "Màn hình phân tích dữ liệu truy cập website" }
faq:
  - q: "Bấm 'Yêu cầu lập chỉ mục' có giải quyết được không?"
    a: "Có thể giúp với vài trang quan trọng vừa cập nhật, nhưng không giải quyết nguyên nhân gốc. Nếu Google đánh giá trang chưa đủ giá trị, trang có thể lại rơi khỏi chỉ mục. Hãy cải thiện trang trước khi yêu cầu."
  - q: "Có cần mọi URL đều được lập chỉ mục không?"
    a: "Không. Trang tag, trang phân trang, trang lọc, trang cảm ơn thường không cần. Chỉ cần lo khi trang quan trọng (dịch vụ, sản phẩm, bài viết có giá trị) nằm trong trạng thái này."
  - q: "Bao lâu thì trang được lập chỉ mục lại sau khi sửa?"
    a: "Không có thời gian cố định. Có thể vài ngày đến vài tuần, tùy tần suất Google thu thập website và mức độ thay đổi của trang."
  - q: "Trạng thái này có phải là bị phạt không?"
    a: "Không. Đây không phải hình phạt mà là quyết định của Google chưa đưa trang vào chỉ mục, thường do đánh giá giá trị, trùng lặp hoặc tín hiệu kỹ thuật."
---

Mở báo cáo Lập chỉ mục trang trong Search Console, nhiều chủ website thấy hàng trăm URL ở trạng thái **"Đã thu thập dữ liệu – hiện chưa được lập chỉ mục"** (bản tiếng Anh: *Crawled – currently not indexed*). Nghĩa là Google đã ghé thăm trang nhưng quyết định chưa đưa vào kết quả tìm kiếm. Trang không có trong chỉ mục thì không thể có thứ hạng.

Bài này giải thích trạng thái này nghĩa là gì, cách phân biệt trường hợp đáng lo và không đáng lo, và quy trình xử lý từng bước mà chúng tôi dùng khi kiểm tra website khách hàng.

## Trạng thái này nghĩa là gì

Google xử lý trang theo các bước: **phát hiện URL → thu thập (crawl) → kết xuất → đánh giá → lập chỉ mục**. Trạng thái "Đã thu thập – hiện chưa được lập chỉ mục" nghĩa là trang đã qua bước thu thập, nhưng ở bước đánh giá, Google chưa chọn đưa vào chỉ mục.

Google không giải thích lý do cụ thể cho từng URL. Theo kinh nghiệm, nguyên nhân thường rơi vào các nhóm: giá trị nội dung, trùng lặp, tín hiệu kỹ thuật, và mức độ quan trọng của trang trong website.

### Phân biệt với "Đã phát hiện – hiện chưa được lập chỉ mục"

| | Đã phát hiện – chưa lập chỉ mục | Đã thu thập – chưa lập chỉ mục |
|---|---|---|
| Google đã ghé trang chưa | Chưa | Rồi |
| Nguyên nhân thường gặp | Website nhiều URL, Google chưa ưu tiên thu thập; máy chủ chậm | Google đã xem và chưa thấy đủ lý do lập chỉ mục |
| Hướng xử lý | Cải thiện ngân sách thu thập, liên kết nội bộ, tốc độ máy chủ | Cải thiện giá trị trang, xử lý trùng lặp, tín hiệu quan trọng |

## Bước 1: Đừng hoảng – lọc URL không cần lập chỉ mục

Rất nhiều URL trong danh sách này **không cần** được lập chỉ mục:

- Trang tag, lưu trữ theo ngày, trang tác giả (WordPress).
- Trang phân trang (`/page/2/`, `?page=3`).
- URL có tham số lọc, sắp xếp, theo dõi (`?utm_source=`, `?sort=`).
- Trang cảm ơn, giỏ hàng, tài khoản.
- Trang đính kèm ảnh.
- Phiên bản URL cũ đã chuyển hướng.
- File, feed (`/feed/`).

Với nhóm này, thay vì cố đưa vào chỉ mục, hãy **chủ động xử lý**: noindex, canonical, chặn tạo URL, hoặc chuyển hướng, để Google tập trung vào trang quan trọng.

## Bước 2: Xuất danh sách và nhóm URL

1. Trong báo cáo Lập chỉ mục trang, bấm vào lý do "Đã thu thập dữ liệu – hiện chưa được lập chỉ mục", xuất danh sách URL.
2. Phân nhóm bằng bảng tính theo mẫu đường dẫn:

| Nhóm | Ví dụ | Số URL | Cần lập chỉ mục? |
|---|---|---|---|
| Bài viết | /bai-viet/... | | Có |
| Trang dịch vụ | /dich-vu/... | | Có |
| Sản phẩm | /san-pham/... | | Có (sản phẩm còn bán) |
| Tag | /tag/... | | Không |
| Phân trang | /page/... | | Không |
| Tham số | ?... | | Không |

3. Tập trung vào nhóm "Có".

Lưu ý: báo cáo chỉ hiển thị mẫu tối đa một số lượng URL nhất định. Với website lớn, kết hợp dữ liệu crawl và sitemap để có bức tranh đầy đủ.

## Bước 3: Kiểm tra kỹ thuật cho từng nhóm quan trọng

Chọn vài URL đại diện, dùng công cụ **Kiểm tra URL** trong Search Console:

- **Google có kết xuất được nội dung không?** Xem ảnh chụp màn hình và HTML đã kết xuất. Nội dung chính có xuất hiện không, hay chỉ có khung trống vì phụ thuộc JavaScript?
- **Canonical do người dùng khai báo và canonical Google chọn** có giống nhau không? Nếu Google chọn URL khác, trang đang bị coi là trùng lặp.
- **Có noindex, chặn robots.txt** không (thường sẽ hiện lý do khác, nhưng nên kiểm tra).
- **Mã phản hồi** là 200.
- **Lần thu thập gần nhất.**

Kiểm tra thêm:

- Trang có nằm trong sitemap không.
- Trang có liên kết nội bộ trỏ đến không, từ trang nào, bao nhiêu.
- Tốc độ phản hồi máy chủ, lỗi 5xx gián đoạn.

## Bước 4: Đánh giá nội dung

Đây là nguyên nhân phổ biến nhất với website doanh nghiệp. Tự hỏi một cách trung thực:

- **Trang có thông tin gì mà các trang khác (trên website mình và trên Internet) chưa có?**
- **Nội dung có đủ để trả lời câu hỏi người tìm không**, hay chỉ vài đoạn chung chung?
- **Trang có gần trùng với trang khác trên website không?** Ví dụ 20 trang "Dịch vụ X tại quận Y" chỉ đổi tên quận; 50 bài viết cùng chủ đề viết lại theo cách khác nhau.
- **Nội dung có phải sao chép, viết lại tự động** từ nguồn khác không?
- **Mô tả sản phẩm có copy từ nhà cung cấp** giống hàng trăm website khác không?

### Các mẫu trang hay bị bỏ qua

| Mẫu | Vấn đề | Cách xử lý |
|---|---|---|
| Trang theo địa phương nhân bản | Gần trùng | Gộp, hoặc viết nội dung riêng thật cho khu vực có hoạt động thật |
| Bài viết ngắn, chung chung | Giá trị thấp | Viết lại sâu hơn, gộp các bài cùng chủ đề |
| Tin tức nội bộ ít giá trị tìm kiếm | Không có nhu cầu tìm | Chấp nhận không index, hoặc noindex |
| Danh mục sản phẩm chỉ có lưới ảnh | Mỏng, trùng với danh mục khác | Thêm nội dung hướng dẫn chọn, gộp danh mục gần giống |
| Sản phẩm biến thể tách trang | Trùng lặp | Gộp về một trang, canonical |
| Bài viết AI hàng loạt không biên tập | Giá trị thấp | Biên tập lại có thông tin nguyên bản, hoặc gỡ |

Xem cách viết nội dung có giá trị: [viết nội dung để AI trích dẫn](/bai-viet/viet-noi-dung-de-ai-trich-dan/) và [viết nội dung trang dịch vụ chuẩn SEO](/bai-viet/viet-noi-dung-trang-dich-vu-chuan-seo/).

## Bước 5: Củng cố tín hiệu quan trọng

Google ưu tiên lập chỉ mục trang mà chính website cho thấy là quan trọng:

- **Liên kết nội bộ:** trang quan trọng được liên kết từ trang chủ, menu, trang danh mục, bài viết liên quan, với anchor text mô tả rõ. Trang chỉ có thể tìm thấy qua sitemap thường bị đánh giá thấp. Xem [internal link và cấu trúc silo](/bai-viet/internal-link-cau-truc-silo/).
- **Độ sâu:** trang quan trọng không nên nằm quá sâu (nhiều lần bấm từ trang chủ).
- **Sitemap chỉ chứa URL chuẩn, có giá trị:** đừng đưa hàng nghìn URL rác vào sitemap.
- **Liên kết từ bên ngoài** đến trang (nếu có) là tín hiệu mạnh.

## Bước 6: Dọn dẹp để Google tập trung

Website có tỉ lệ URL chất lượng thấp cao có thể khiến Google đánh giá chung website kém hơn và thu thập ít hơn. Dọn dẹp:

- **Gộp** các trang trùng ý định thành một trang mạnh, chuyển hướng 301 trang bị gộp.
- **Gỡ** trang không có giá trị và không có traffic, liên kết ngoài (trả 404/410).
- **noindex** trang cần cho người dùng nhưng không cần trên Google.
- **Ngăn sinh URL rác:** tắt trang đính kèm, hạn chế tag, xử lý tham số lọc.

## Bước 7: Yêu cầu lập chỉ mục và theo dõi

Sau khi cải thiện:

1. Dùng **Kiểm tra URL → Yêu cầu lập chỉ mục** cho những trang quan trọng nhất (số lượng có giới hạn mỗi ngày).
2. Đảm bảo sitemap cập nhật với ngày sửa đổi chính xác.
3. Bấm **Xác thực bản sửa lỗi** trong báo cáo nếu đã sửa hàng loạt.
4. Theo dõi số URL được lập chỉ mục theo nhóm trong vài tuần.

Đừng yêu cầu lập chỉ mục lặp lại nhiều lần cho cùng một URL chưa thay đổi.

## Trường hợp đặc biệt

### Website mới

Website mới chưa có uy tín, Google thường lập chỉ mục từ từ. Tập trung vào nội dung chất lượng cho trang quan trọng, liên kết nội bộ rõ, sitemap sạch, xây dựng vài liên kết, hồ sơ doanh nghiệp. Tránh đăng hàng loạt nội dung mỏng ngay từ đầu.

### Sau khi làm lại website

Nhiều URL mới cùng lúc, URL cũ chuyển hướng. Theo dõi kỹ trong 90 ngày, đảm bảo chuyển hướng đúng, canonical đúng. Xem [chuyển website cũ sang mới không mất SEO](/bai-viet/chuyen-website-cu-sang-moi-khong-mat-seo/).

### Website JavaScript

Nội dung chỉ được dựng trên trình duyệt có thể khiến Google kết xuất chậm hoặc không đầy đủ. Chuyển sang kết xuất phía máy chủ hoặc tạo trang tĩnh. Xem [SEO cho Next.js](/bai-viet/seo-cho-nextjs-ssr-ssg-metadata-sitemap/).

### Website thương mại điện tử

Bộ lọc, phân trang, biến thể sinh rất nhiều URL. Xem [website thương mại điện tử chuẩn SEO](/bai-viet/thiet-ke-website-thuong-mai-dien-tu-chuan-seo/).

## Ví dụ: kiểm tra website dịch vụ có 400 URL chưa lập chỉ mục

Một website doanh nghiệp dịch vụ có khoảng 400 URL ở trạng thái này. Sau khi phân nhóm:

- Khoảng 60% là trang tag, trang đính kèm ảnh và phân trang của WordPress → noindex và tắt trang đính kèm.
- Khoảng 20% là trang giải pháp theo ngành có nội dung gần giống nhau, mỗi trang vài trăm chữ → gộp thành ít trang hơn với nội dung riêng cho từng ngành có hoạt động thật, chuyển hướng 301.
- Khoảng 15% là bài tin tức nội bộ ít nhu cầu tìm kiếm → giữ cho khách đọc, chấp nhận không lập chỉ mục.
- Phần còn lại là bài kiến thức ngắn → viết lại sâu hơn, thêm liên kết nội bộ từ trang dịch vụ.

Kết quả sau vài tháng: số trang quan trọng được lập chỉ mục tăng, Google thu thập tập trung hơn, các trang dịch vụ chính có thêm lượt hiển thị.

## Các trạng thái liên quan trong báo cáo Lập chỉ mục

Khi xử lý, bạn sẽ gặp thêm nhiều lý do khác trong cùng báo cáo. Hiểu đúng giúp không xử lý nhầm:

| Lý do | Ý nghĩa | Cần làm gì |
|---|---|---|
| Trang thay thế có thẻ chính tắc thích hợp | Trang trỏ canonical sang trang khác, Google tôn trọng | Thường bình thường |
| Trùng lặp, Google chọn trang chính tắc khác với người dùng | Google không đồng ý canonical bạn khai báo | Kiểm tra nội dung trùng, liên kết nội bộ, sitemap |
| Trang có lệnh chuyển hướng | URL cũ chuyển hướng | Bình thường nếu chủ đích |
| Bị loại trừ bởi thẻ noindex | Có noindex | Kiểm tra đúng chủ đích không |
| Bị chặn bởi robots.txt | Bot không được thu thập | Kiểm tra trang quan trọng có bị chặn nhầm |
| Không tìm thấy (404) | URL không tồn tại | Chuyển hướng nếu URL có giá trị, còn lại bình thường |
| Soft 404 | Trang trả 200 nhưng trông như trang lỗi, trống | Thêm nội dung hoặc trả 404 thật |
| Lỗi máy chủ (5xx) | Máy chủ lỗi khi Google thu thập | Ưu tiên sửa ngay |

Lỗi máy chủ và chặn nhầm trang quan trọng là hai vấn đề cần xử lý trước tiên, vì ảnh hưởng toàn website.

## Checklist nhanh

- [ ] Đã lọc URL không cần lập chỉ mục và xử lý chủ động.
- [ ] Nội dung chính hiển thị trong HTML đã kết xuất.
- [ ] Canonical Google chọn trùng canonical khai báo.
- [ ] Trang có nội dung riêng, đủ sâu, không trùng trang khác.
- [ ] Trang được liên kết nội bộ từ trang quan trọng.
- [ ] Sitemap sạch, chỉ chứa URL chuẩn có giá trị.
- [ ] Máy chủ ổn định, phản hồi nhanh.
- [ ] Đã gộp, gỡ trang yếu trùng ý định.

## Làm cùng Tấn Phát Digital

Tấn Phát Digital thường bắt đầu dự án SEO bằng kiểm tra lập chỉ mục theo đúng quy trình trên: phân nhóm URL, chẩn đoán kỹ thuật, đánh giá nội dung, rồi lập kế hoạch gộp, viết lại, dọn dẹp. Xem [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website) và [dịch vụ SEO tổng thể gồm những gì](/bai-viet/dich-vu-seo-tong-the-gom-nhung-gi/). Nếu nguyên nhân nằm ở cấu trúc website, xem [cấu trúc URL và sitemap chuẩn SEO](/bai-viet/cau-truc-url-sitemap-website-chuan-seo/).
