---
title: "Chuyển website cũ sang website mới không mất SEO: quy trình và checklist chi tiết"
description: "Quy trình migration website giữ thứ hạng: lấy số liệu nền, lập bảng ánh xạ URL, chuyển hướng 301, giữ nội dung và metadata, kiểm tra staging, ngày ra mắt và theo dõi 90 ngày sau."
pubDate: 2026-12-17
category: seo
tags: ["Migration", "Redirect 301", "SEO kỹ thuật"]
mainKeyword: "chuyển website không mất SEO"
secondaryKeywords: ["migration website", "redirect 301", "làm lại website giữ thứ hạng", "đổi tên miền không mất SEO", "chuyển WordPress sang Next.js", "checklist migration SEO"]
service: seo
cover: { id: 205316, slug: "silver-imac-near-white-ceramic-kettle-205316", alt: "Máy tính iMac trên bàn làm việc" }
faq:
  - q: "Chuyển website mới có chắc chắn bị giảm traffic không?"
    a: "Không chắc chắn. Biến động nhẹ trong vài tuần đầu là thường gặp khi Google xử lý lại URL. Nếu làm đúng chuyển hướng và giữ nội dung, traffic thường phục hồi và có thể tăng nhờ website mới tốt hơn."
  - q: "Chuyển hướng 301 cần giữ bao lâu?"
    a: "Càng lâu càng tốt, tối thiểu một năm. Google khuyến nghị giữ chuyển hướng ít nhất một năm, và trên thực tế nên giữ lâu dài vì vẫn còn liên kết ngoài và người dùng lưu đường dẫn cũ."
  - q: "Có nên đổi tên miền cùng lúc làm lại website?"
    a: "Nên tránh làm nhiều thay đổi lớn cùng lúc. Nếu bắt buộc, cần dùng thêm công cụ Thay đổi địa chỉ trong Search Console và theo dõi sát hơn."
  - q: "Nội dung cũ chất lượng thấp có nên bỏ khi chuyển?"
    a: "Có thể, nhưng hãy xem dữ liệu trước. Trang có traffic, có liên kết ngoài hoặc có chuyển đổi nên giữ và cải thiện. Trang không có giá trị có thể gộp vào trang liên quan bằng chuyển hướng 301."
---

Làm lại website là lúc doanh nghiệp dễ mất thứ hạng nhất. Kịch bản quen thuộc: website mới ra mắt đẹp hơn, nhanh hơn, nhưng hai tuần sau lượng khách từ Google giảm một nửa. Nguyên nhân gần như luôn giống nhau: URL thay đổi mà không chuyển hướng, nội dung bị cắt bớt, thẻ tiêu đề bị viết lại, hoặc website mới vô tình chặn Google.

Tin tốt là những lỗi này phòng được. Bài này trình bày quy trình **chuyển website không mất SEO** mà chúng tôi dùng cho các dự án làm lại website, chuyển nền tảng (ví dụ WordPress sang Next.js) hoặc đổi tên miền.

## Các loại migration và mức rủi ro

| Loại thay đổi | Ví dụ | Rủi ro |
|---|---|---|
| Đổi giao diện, giữ URL và nội dung | Làm mới thiết kế WordPress | Thấp |
| Đổi nền tảng, giữ URL | WordPress sang Next.js, cùng đường dẫn | Trung bình |
| Đổi cấu trúc URL | `/?p=123` sang `/dich-vu/thiet-ke-website/` | Cao |
| Gộp, cắt nội dung | Gộp 3 trang dịch vụ thành 1 | Cao |
| Đổi tên miền | Tên miền cũ sang tên miền mới | Cao |
| Chuyển HTTP sang HTTPS | | Thấp nếu làm đúng |
| Kết hợp nhiều thay đổi trên | | Rất cao |

Nguyên tắc chung: **càng ít thay đổi cùng lúc càng dễ kiểm soát**. Nếu được, giữ nguyên URL của các trang quan trọng.

## Giai đoạn 1: Lấy số liệu nền (trước khi làm)

Không có số liệu nền, bạn sẽ không biết website mới tốt hơn hay tệ hơn, và không biết cần sửa trang nào.

### Thu thập

- **Search Console:** xuất báo cáo Hiệu suất 12–16 tháng (truy vấn, trang, lượt nhấp, lượt hiển thị, vị trí). Báo cáo Lập chỉ mục trang.
- **GA4:** lượt truy cập tự nhiên theo trang đích, chuyển đổi theo trang.
- **Danh sách toàn bộ URL hiện có:** crawl website bằng công cụ thu thập (Screaming Frog hoặc tương đương), kết hợp sitemap và URL có lượt hiển thị trong Search Console.
- **Liên kết ngoài:** trang nào có nhiều liên kết từ website khác trỏ vào.
- **Thứ hạng các từ khóa chính** tại thời điểm trước khi chuyển.
- **Metadata hiện tại:** title, meta description, H1, canonical của mọi trang.
- **Dữ liệu có cấu trúc** đang dùng.

### Xác định trang quan trọng

Đánh dấu trang thuộc nhóm:

- Có lượt nhấp tự nhiên đáng kể.
- Có chuyển đổi (form, cuộc gọi).
- Có liên kết ngoài chất lượng.
- Là trang dịch vụ hoặc sản phẩm chủ lực.

Đây là những trang không được phép sai sót.

## Giai đoạn 2: Bảng ánh xạ URL

Đây là tài liệu quan trọng nhất của cả dự án. Mỗi URL cũ có một dòng:

| URL cũ | URL mới | Hành động | Ghi chú |
|---|---|---|---|
| /dich-vu-thiet-ke-web.html | /dich-vu/thiet-ke-website/ | 301 | Trang chủ lực |
| /tin-tuc/?p=245 | /blog/core-web-vitals/ | 301 | |
| /dich-vu-seo-local/ | /dich-vu/seo/ | 301 | Gộp vào trang SEO |
| /khuyen-mai-tet-2022/ | (không) | 410 | Hết giá trị, không có liên kết |
| /gioi-thieu/ | /gioi-thieu/ | Giữ nguyên | |

### Nguyên tắc ánh xạ

- **Mỗi URL cũ chuyển đến URL mới tương đương nhất về nội dung**, không chuyển hàng loạt về trang chủ. Chuyển hướng về trang chủ thường bị Google coi như trang không tồn tại (soft 404).
- **Chuyển hướng trực tiếp một bước**, không qua chuỗi A → B → C.
- **Trang bỏ không có trang tương đương**: trả 404 hoặc 410 nếu không có giá trị; nếu có liên kết ngoài, chuyển đến trang gần nhất về chủ đề.
- **Các biến thể URL:** có và không có dấu gạch chéo cuối, chữ hoa, tham số, phiên bản `www`, `http`. Website mới cần xử lý nhất quán.
- **Ảnh và file PDF** có traffic hoặc liên kết ngoài cũng cần chuyển hướng.

## Giai đoạn 3: Giữ nội dung và tín hiệu SEO

Website mới thường được thiết kế lại nội dung. Đây là nơi mất thứ hạng âm thầm nhất.

### Nội dung

- **Không cắt nội dung trang đang xếp hạng** chỉ vì thiết kế mới "gọn hơn". Nếu cần rút gọn, giữ lại các phần trả lời đúng truy vấn đang mang traffic.
- Kiểm tra truy vấn trong Search Console của từng trang quan trọng, đảm bảo nội dung mới vẫn trả lời các truy vấn đó.
- **Cải thiện được thì càng tốt:** đây là cơ hội bổ sung nội dung thiếu, FAQ, bảng giá.

### Metadata

- Giữ hoặc cải thiện **title, meta description** của trang quan trọng. Không để hệ thống mới tự sinh title chung chung.
- **Một H1** rõ ràng mỗi trang.
- **Canonical** trỏ đúng URL mới của chính trang.
- **Hreflang** nếu là website đa ngôn ngữ. Xem [website đa ngôn ngữ chuẩn SEO](/bai-viet/thiet-ke-website-da-ngon-ngu-chuan-seo/).

### Liên kết nội bộ

Cập nhật liên kết nội bộ trỏ thẳng đến URL mới, không dựa vào chuyển hướng. Giữ cấu trúc liên kết đến trang quan trọng ít nhất như cũ. Xem [internal link và cấu trúc silo](/bai-viet/internal-link-cau-truc-silo/).

### Dữ liệu có cấu trúc

Chuyển lại toàn bộ schema đang có (Organization, LocalBusiness, Product, Article, FAQ, Breadcrumb), kiểm tra bằng công cụ Kiểm tra kết quả nhiều định dạng của Google.

### Hình ảnh

Giữ alt text, tên file có nghĩa, và chuyển hướng ảnh có traffic từ Google Hình ảnh.

## Giai đoạn 4: Kiểm tra trên môi trường staging

Trước ngày ra mắt, website mới chạy trên môi trường thử nghiệm (staging):

- **Chặn lập chỉ mục staging** bằng mật khẩu (tốt nhất) hoặc noindex. Ghi chú rõ để không quên gỡ khi ra mắt.
- **Crawl toàn bộ staging:** tìm liên kết hỏng, trang thiếu title, trùng lặp, chuỗi chuyển hướng.
- **Kiểm tra bảng ánh xạ:** chạy danh sách URL cũ qua cấu hình chuyển hướng trên staging, đảm bảo mọi URL trả về 301 đến đúng đích, đích trả về 200.
- **Kiểm tra tốc độ, Core Web Vitals** trên di động. Xem [Core Web Vitals](/bai-viet/core-web-vitals-do-va-toi-uu/).
- **Kiểm tra kết xuất:** nội dung chính có trong HTML, không phụ thuộc hoàn toàn JavaScript.
- **Kiểm tra tracking:** GA4, Google Tag Manager, mã chuyển đổi quảng cáo, pixel.
- **Kiểm tra form:** gửi thử, đảm bảo đến đúng email hoặc CRM.

### Checklist trước ra mắt

- [ ] Bảng ánh xạ URL hoàn chỉnh, đã kiểm tra trên staging.
- [ ] Title, description, H1 trang quan trọng đã duyệt.
- [ ] Canonical, hreflang đúng.
- [ ] Schema hợp lệ.
- [ ] Sitemap XML mới chỉ chứa URL mới, trả về 200.
- [ ] robots.txt của website mới đúng (không chặn toàn bộ).
- [ ] Không có noindex sót lại từ staging.
- [ ] Tracking hoạt động.
- [ ] Tốc độ đạt yêu cầu.
- [ ] Đã sao lưu website cũ đầy đủ.

## Giai đoạn 5: Ngày ra mắt

- **Chọn thời điểm ít traffic** (đầu tuần, tránh mùa cao điểm kinh doanh).
- **Triển khai website mới và cấu hình chuyển hướng cùng lúc.**
- **Gỡ chặn lập chỉ mục,** kiểm tra lại robots.txt và thẻ meta robots trên môi trường thật.
- **Kiểm tra ngay 20–50 URL cũ quan trọng nhất** bằng công cụ kiểm tra mã phản hồi.
- **Gửi sitemap mới** trong Search Console.
- **Kiểm tra URL** các trang quan trọng bằng công cụ Kiểm tra URL, yêu cầu lập chỉ mục.
- **Đổi tên miền:** dùng công cụ Thay đổi địa chỉ trong Search Console, giữ quyền sở hữu cả tên miền cũ.
- **Cập nhật liên kết bên ngoài bạn kiểm soát:** hồ sơ Google Business Profile, mạng xã hội, quảng cáo, chữ ký email, danh bạ doanh nghiệp.

## Giai đoạn 6: Theo dõi 90 ngày sau

| Thời điểm | Việc cần làm |
|---|---|
| Ngày 1–3 | Kiểm tra lỗi 404 trong nhật ký máy chủ, sửa chuyển hướng thiếu |
| Tuần 1 | Search Console: lỗi thu thập, trang không tìm thấy, sitemap đã xử lý |
| Tuần 2–4 | So sánh lượt nhấp, lượt hiển thị theo trang với số nền |
| Tháng 2–3 | Thứ hạng từ khóa chính, trạng thái lập chỉ mục, chuyển đổi |

### Đọc số liệu

- **Dao động nhẹ trong vài tuần đầu** là bình thường khi Google xử lý lại URL.
- **Một nhóm trang giảm mạnh** trong khi phần còn lại ổn: kiểm tra chuyển hướng, nội dung, canonical của nhóm đó.
- **Toàn bộ website giảm mạnh:** kiểm tra ngay robots.txt, noindex, lỗi máy chủ, chuyển hướng sai hàng loạt.

### Báo cáo trước sau

So sánh cùng khoảng thời gian trước và sau, loại trừ yếu tố mùa vụ nếu có. Xem [cách đọc dữ liệu khi website đã thu thập nhưng chưa lập chỉ mục](/bai-viet/da-thu-thap-du-lieu-chua-lap-chi-muc/) nếu thấy nhiều trang mới chưa được lập chỉ mục.

## Trường hợp riêng: chuyển WordPress sang Next.js

Đây là dạng migration chúng tôi làm nhiều. Vài điểm cần chú ý:

- **Cấu trúc URL WordPress** (năm, tháng, danh mục trong đường dẫn) cần quyết định giữ hay đổi. Giữ được thì giữ.
- **Trang tag, trang tác giả, trang phân trang, trang đính kèm** của WordPress: quyết định từng loại là giữ, chuyển hướng hay bỏ.
- **Nội dung tạo bởi shortcode, page builder** cần chuyển đổi cẩn thận, kiểm tra hiển thị.
- **Ảnh trong thư viện media**: giữ đường dẫn hoặc chuyển hướng ảnh có traffic.
- **Kết xuất:** dùng SSG hoặc SSR để nội dung có trong HTML. Xem [SEO cho Next.js](/bai-viet/seo-cho-nextjs-ssr-ssg-metadata-sitemap/) và [Next.js hay WordPress](/bai-viet/nextjs-hay-wordpress-cho-website-doanh-nghiep/).
- **Chuyển hướng** cấu hình ở tầng máy chủ, CDN hoặc trong cấu hình framework, không dùng JavaScript phía trình duyệt.

## Trường hợp riêng: đổi tên miền

Đổi tên miền (do đổi thương hiệu, chuyển từ tên miền quốc tế sang `.vn` hoặc ngược lại) có thêm các bước:

1. **Xác minh cả hai tên miền** trong Search Console.
2. **Chuyển hướng 301 từng URL** của tên miền cũ sang URL tương ứng trên tên miền mới, không chuyển tất cả về trang chủ.
3. **Dùng công cụ Thay đổi địa chỉ** trong Search Console của tên miền cũ.
4. **Giữ tên miền cũ** và gia hạn lâu dài. Để tên miền cũ hết hạn là mất toàn bộ chuyển hướng và có thể bị người khác mua lại.
5. **Liên hệ các website có liên kết quan trọng** để cập nhật đường dẫn mới.
6. **Cập nhật hồ sơ doanh nghiệp, mạng xã hội** và mọi nơi có ghi website.
7. **Thông báo cho khách hàng** để tránh nhầm lẫn với website giả mạo.

## Bảng phân công trách nhiệm

| Hạng mục | Người chịu trách nhiệm |
|---|---|
| Số liệu nền, bảng ánh xạ URL | Đội SEO |
| Nội dung trang quan trọng | Đội nội dung, chủ doanh nghiệp duyệt |
| Cấu hình chuyển hướng, máy chủ | Đội kỹ thuật |
| Tracking, mã quảng cáo | Marketing |
| Kiểm tra staging | SEO và kỹ thuật cùng làm |
| Theo dõi sau ra mắt | Đội SEO, báo cáo cho chủ doanh nghiệp |

Rất nhiều sự cố xảy ra vì ai cũng nghĩ người khác đã kiểm tra chuyển hướng. Ghi rõ tên người cho từng hạng mục.

## Những sai lầm gây mất thứ hạng

1. **Không có bảng ánh xạ URL**, hoặc chuyển hướng toàn bộ về trang chủ.
2. **Quên gỡ noindex hoặc chặn robots.txt** từ staging.
3. **Cắt nội dung** trang đang xếp hạng.
4. **Chuỗi chuyển hướng** nhiều bước, đặc biệt sau nhiều lần làm lại website.
5. **Dùng chuyển hướng 302** (tạm thời) thay vì 301.
6. **Sitemap mới chứa URL cũ** hoặc URL chuyển hướng.
7. **Gỡ chuyển hướng sau vài tháng** vì nghĩ "Google đã cập nhật rồi".
8. **Mất tracking**, không đo được tác động.
9. **Đổi tên miền, nền tảng, cấu trúc URL và nội dung cùng lúc** rồi không biết nguyên nhân khi có sự cố.

## Làm cùng Tấn Phát Digital

Mọi dự án làm lại website của Tấn Phát Digital đều có bảng ánh xạ URL, kiểm tra staging và theo dõi sau ra mắt như trên. Xem [quy trình thiết kế website chuẩn SEO](/bai-viet/quy-trinh-thiet-ke-website-chuan-seo/) và [dịch vụ thiết kế website](https://tanphatdigital.com/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh). Nếu website vừa chuyển đổi và đang mất traffic, [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website) có thể bắt đầu bằng việc rà soát chuyển hướng, lập chỉ mục và nội dung để tìm nguyên nhân.
