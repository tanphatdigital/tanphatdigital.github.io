---
title: "Redirect 301, 302, 307, 308, 410: khi nào dùng loại nào cho SEO"
description: "Phân biệt chuyển hướng 301, 302, 307, 308 và mã 404, 410; khi nào dùng loại nào, cách cấu hình trên WordPress, Nginx, Apache, Next.js, lỗi chuỗi và vòng lặp chuyển hướng, cách kiểm tra."
pubDate: 2027-01-10
category: seo
tags: ["Redirect", "301", "SEO kỹ thuật"]
mainKeyword: "redirect 301"
secondaryKeywords: ["chuyển hướng 301", "redirect 302", "301 và 302 khác nhau", "mã 410", "chuỗi chuyển hướng", "lỗi vòng lặp chuyển hướng"]
service: seo
cover: { id: 2801126, slug: "white-and-brown-direction-2801126", alt: "Biển chỉ hướng" }
faq:
  - q: "Chuyển hướng 301 có làm mất sức mạnh SEO không?"
    a: "Google cho biết chuyển hướng 301, 302, 307, 308 không làm mất PageRank. Rủi ro SEO đến từ chuyển hướng sai đích, chuỗi dài, chuyển hướng về trang không liên quan hoặc về trang chủ hàng loạt."
  - q: "Nên giữ chuyển hướng 301 trong bao lâu?"
    a: "Càng lâu càng tốt, tối thiểu một năm theo khuyến nghị của Google. Với URL có liên kết từ website khác, nên giữ lâu dài."
  - q: "Xóa trang thì nên trả 404 hay 410?"
    a: "Cả hai đều báo trang không còn. 410 cho biết xóa vĩnh viễn và có thể được xử lý nhanh hơn một chút. Khác biệt thực tế nhỏ; quan trọng hơn là chuyển hướng 301 nếu có trang thay thế phù hợp."
  - q: "Có nên chuyển hướng tất cả trang lỗi 404 về trang chủ không?"
    a: "Không. Google có thể coi đó là soft 404, người dùng bị đưa đến trang không liên quan. Chỉ chuyển hướng khi có trang thay thế tương ứng; còn lại để 404 hoặc 410 với trang lỗi hữu ích."
---

Chuyển hướng là thao tác kỹ thuật đơn giản nhưng ảnh hưởng lớn đến SEO. Một website thay đổi URL không chuyển hướng có thể mất phần lớn lượt truy cập tự nhiên. Ngược lại, chuyển hướng sai loại, sai đích, tạo chuỗi dài hoặc vòng lặp làm Google và người dùng lạc đường.

Bài này giải thích **redirect 301, 302, 307, 308** và mã **404, 410**: ý nghĩa, khi nào dùng, cách cấu hình trên các nền tảng phổ biến, lỗi thường gặp và cách kiểm tra.

## Các mã trạng thái cần biết

| Mã | Tên | Ý nghĩa | Google xử lý |
|---|---|---|---|
| 301 | Moved Permanently | Chuyển vĩnh viễn | Tín hiệu mạnh để URL đích thành URL chuẩn |
| 308 | Permanent Redirect | Chuyển vĩnh viễn, giữ nguyên phương thức HTTP | Như 301 |
| 302 | Found | Chuyển tạm thời | Tín hiệu yếu; URL nguồn có thể vẫn được giữ làm chuẩn |
| 307 | Temporary Redirect | Chuyển tạm thời, giữ nguyên phương thức | Như 302 |
| 404 | Not Found | Không tìm thấy | Loại khỏi chỉ mục sau một thời gian |
| 410 | Gone | Đã xóa vĩnh viễn | Loại khỏi chỉ mục, có thể nhanh hơn 404 một chút |
| 200 | OK | Trang hoạt động | Lập chỉ mục bình thường |

Ngoài ra có chuyển hướng bằng thẻ meta refresh và JavaScript; Google có thể xử lý nhưng nên ưu tiên chuyển hướng phía máy chủ.

## Khi nào dùng loại nào

| Tình huống | Nên dùng |
|---|---|
| Đổi URL bài viết, trang dịch vụ | 301 (hoặc 308) |
| Đổi tên miền | 301 từng URL sang URL tương ứng |
| Chuyển HTTP sang HTTPS, www sang không www | 301 |
| Gộp nhiều bài trùng chủ đề thành một | 301 các bài cũ về bài gộp |
| Sản phẩm ngừng kinh doanh, có sản phẩm thay thế | 301 về sản phẩm thay thế hoặc danh mục gần nhất |
| Sản phẩm hết hàng tạm thời | Giữ trang 200, ghi rõ hết hàng, không chuyển hướng |
| Khuyến mãi tạm thời, bảo trì trang trong vài ngày | 302 hoặc 307 |
| Chuyển hướng theo ngôn ngữ, vị trí người dùng | Cẩn trọng; thường không tự động chuyển, dùng hreflang và gợi ý |
| Trang xóa, không có thay thế | 404 hoặc 410 |
| Trang rác, spam bị chèn vào website (sau khi bị tấn công) | 410 |

## 301 và 302 khác nhau thế nào trong thực tế

- **301:** "Trang này đã chuyển hẳn." Google chuyển dần tín hiệu và hiển thị URL mới.
- **302:** "Tạm thời ở chỗ khác, sẽ quay lại." Google có thể giữ URL cũ trên kết quả tìm kiếm.

Lỗi phổ biến: dùng 302 cho thay đổi vĩnh viễn (nhiều plugin, cấu hình mặc định là 302). Nếu 302 tồn tại lâu, Google có thể coi như 301, nhưng không nên dựa vào điều này.

## Nguyên tắc chuyển hướng đúng

1. **Một bước:** URL cũ → URL đích cuối cùng, không qua trung gian.
2. **Đích tương ứng nội dung:** bài về "chi phí xây nhà" chuyển về bài chi phí xây nhà mới, không về trang chủ.
3. **Đích trả 200:** không chuyển về trang 404 hoặc trang lại chuyển hướng tiếp.
4. **Cập nhật liên kết nội bộ** trỏ thẳng URL mới, không dựa vào chuyển hướng.
5. **Sitemap chỉ chứa URL mới.**
6. **Giữ chuyển hướng lâu dài.**

## Cấu hình trên các nền tảng

### WordPress

- Dùng plugin quản lý chuyển hướng hoặc tính năng chuyển hướng của plugin SEO.
- Chọn đúng loại 301.
- Với số lượng lớn, nhập bảng CSV.
- Tránh để nhiều plugin cùng quản lý chuyển hướng.

### Nginx

```nginx
# Một URL
location = /dich-vu-cu/ {
    return 301 /dich-vu/thiet-ke-website/;
}

# Theo mẫu
rewrite ^/tin-tuc/(.*)$ /blog/$1 permanent;
```

### Apache (.htaccess)

```apache
Redirect 301 /dich-vu-cu/ https://tenmien.com/dich-vu/thiet-ke-website/
RewriteEngine On
RewriteRule ^tin-tuc/(.*)$ /blog/$1 [R=301,L]
```

### Next.js

```js
// next.config.js
module.exports = {
  async redirects() {
    return [
      { source: '/dich-vu-cu', destination: '/dich-vu/thiet-ke-website', permanent: true },
      { source: '/tin-tuc/:slug', destination: '/blog/:slug', permanent: true },
    ]
  },
}
```

`permanent: true` tạo mã 308, Google xử lý như 301.

### Cloudflare và CDN

Có thể đặt quy tắc chuyển hướng ở tầng CDN, hữu ích khi đổi tên miền hoặc chuyển hàng loạt. Cần tránh trùng quy tắc với máy chủ gốc gây vòng lặp.

## Lỗi chuyển hướng thường gặp

| Lỗi | Ví dụ | Hậu quả | Cách sửa |
|---|---|---|---|
| Chuỗi chuyển hướng | A → B → C → D | Chậm, bot có thể dừng giữa chừng | A → D trực tiếp |
| Vòng lặp | A → B → A | Trang không truy cập được | Sửa quy tắc trùng |
| Chuyển hướng hàng loạt về trang chủ | Mọi URL cũ → / | Soft 404, mất tín hiệu từng trang | Ánh xạ từng URL |
| Dùng 302 cho thay đổi vĩnh viễn | Đổi URL bằng 302 | URL cũ còn trên kết quả | Đổi sang 301 |
| Chuyển hướng đến trang 404 | URL đích bị xóa sau | Mất trang | Cập nhật đích |
| Chuyển hướng HTTP → HTTPS → www → không www | Nhiều bước | Chuỗi | Gộp thành một bước |
| Quên dấu gạch chéo cuối | `/a` và `/a/` khác quy tắc | Chuỗi hoặc 404 | Chuẩn hóa |
| Chuyển hướng tự động theo IP, ngôn ngữ | Bot từ Mỹ luôn bị chuyển sang bản tiếng Anh | Bản tiếng Việt khó được lập chỉ mục | Dùng hreflang, banner gợi ý |

## Kiểm tra chuyển hướng

1. **Dòng lệnh:** `curl -I https://tenmien.com/url-cu/` xem mã trạng thái và Location.
2. **Tiện ích trình duyệt** hiển thị chuỗi chuyển hướng.
3. **Công cụ crawl:** liệt kê URL chuyển hướng, chuỗi, vòng lặp, liên kết nội bộ trỏ vào URL chuyển hướng.
4. **Search Console:** Kiểm tra URL cũ; báo cáo Trang có nhóm "Trang có chuyển hướng", "Lỗi chuyển hướng".
5. **Danh sách URL cũ:** khi chuyển website, kiểm tra toàn bộ danh sách URL cũ trả 301 đến đúng đích.

## Chuyển hướng khi thay website

Bảng chuyển hướng là tài liệu quan trọng nhất khi thiết kế lại hoặc chuyển nền tảng:

| URL cũ | URL mới | Lý do | Kiểm tra |
|---|---|---|---|
| /dich-vu.html | /dich-vu/ | Đổi cấu trúc | ✓ |
| /tin-tuc/chi-phi-xay-nha-2023 | /blog/chi-phi-xay-nha-pho/ | Gộp, cập nhật | ✓ |
| /san-pham/mau-cu-x | /san-pham/mau-moi-y/ | Sản phẩm thay thế | ✓ |
| /trang-thu-nghiem | (410) | Không còn giá trị | ✓ |

Nguồn danh sách URL cũ: sitemap cũ, Search Console (trang có lượt hiển thị), GA4 (trang đích), công cụ crawl, danh sách backlink. Xem [chuyển website cũ sang mới không mất SEO](/bai-viet/chuyen-website-cu-sang-moi-khong-mat-seo/) và [thiết kế lại website](/bai-viet/thiet-ke-lai-website-redesign/).

## Ánh xạ URL: chọn đích chuyển hướng thế nào

Chọn đích đúng quan trọng hơn chọn đúng mã. Thứ tự ưu tiên khi tìm đích cho một URL cũ:

1. **Trang mới có cùng nội dung** (cùng bài, cùng sản phẩm, cùng dịch vụ ở URL mới).
2. **Trang gộp** chứa nội dung của trang cũ.
3. **Trang thay thế gần nhất** (sản phẩm đời mới, dịch vụ tương đương).
4. **Trang danh mục cha** phù hợp chủ đề (khi người dùng vẫn tìm được thứ họ cần).
5. **Không có trang phù hợp:** để 404 hoặc 410.

Câu hỏi kiểm tra: người dùng bấm vào URL cũ từ Google hoặc từ một bài báo, đến trang đích, có thấy thứ họ đang tìm không? Nếu không, đích chưa đúng.

### Ánh xạ số lượng lớn

Với website hàng nghìn URL:

- Xuất danh sách URL cũ kèm tiêu đề, H1.
- Xuất danh sách URL mới kèm tiêu đề, H1.
- Ghép tự động theo slug, mã sản phẩm, tiêu đề tương tự; kiểm tra thủ công nhóm URL có lượt truy cập, liên kết nhiều nhất.
- Dùng quy tắc theo mẫu (regex) cho nhóm URL có cấu trúc giống nhau, nhưng kiểm tra kỹ để không bắt nhầm.

## Chuyển hướng và tốc độ

Mỗi bước chuyển hướng là một yêu cầu mạng thêm, đặc biệt chậm trên di động. Các chuỗi thường gặp không ai để ý:

- Link quảng cáo trỏ `http://tenmien.com/landing` → `https://` → `https://www.` → `/landing/`: ba bước trước khi trang tải.
- Mã QR in trên ấn phẩm trỏ URL cũ đã chuyển hai lần.
- Liên kết trong email marketing dùng URL rút gọn rồi đến URL có tham số, rồi chuyển hướng.

Rà soát định kỳ các URL dùng trong quảng cáo, mã QR, chữ ký email, hồ sơ mạng xã hội; cập nhật về URL cuối.

## Chuyển hướng và quảng cáo

Khi đổi URL trang đích của quảng cáo:

- Cập nhật URL cuối cùng trong quảng cáo, không dựa vào chuyển hướng.
- Kiểm tra tham số theo dõi (UTM, gclid) được giữ qua chuyển hướng nếu buộc phải chuyển.
- Một số nền tảng quảng cáo từ chối hoặc cảnh báo khi trang đích chuyển hướng sang tên miền khác.

## Trang 404 hữu ích

Với URL không còn và không có thay thế:

- Trả đúng mã 404 (không trả 200 với nội dung "không tìm thấy", gọi là soft 404).
- Giao diện có thanh tìm kiếm, liên kết đến trang dịch vụ chính, bài phổ biến.
- Theo dõi 404 trong Search Console; URL 404 có nhiều liên kết từ ngoài nên cân nhắc chuyển hướng.

## Đổi tên miền: lưu ý thêm

- Chuyển hướng từng URL sang URL tương ứng trên tên miền mới.
- Dùng công cụ Thay đổi địa chỉ trong Search Console.
- Giữ tên miền cũ và chuyển hướng lâu dài, gia hạn tên miền cũ.
- Cập nhật Google Business Profile, mạng xã hội, danh bạ, quảng cáo.
- Theo dõi cả hai thuộc tính trong Search Console.

## Ví dụ: gộp 40 bài tin ngắn thành 8 bài đầy đủ

Một website dịch vụ vệ sinh có 40 bài tin ngắn, nhiều bài trùng chủ đề ("cách vệ sinh máy lạnh tại nhà", "tự vệ sinh máy lạnh", "vệ sinh máy lạnh bao lâu một lần"). Không bài nào xếp hạng tốt.

Cách làm:

1. Nhóm 40 bài theo ý định tìm kiếm, được 8 nhóm.
2. Viết 8 bài đầy đủ, mỗi bài trả lời trọn một nhóm câu hỏi; giữ URL của bài cũ có nhiều lượt nhấp nhất làm URL bài gộp.
3. 32 URL còn lại chuyển hướng 301 về bài gộp tương ứng.
4. Sửa liên kết nội bộ trỏ thẳng URL bài gộp, cập nhật sitemap.
5. Theo dõi trong Search Console 6–8 tuần: URL cũ rời chỉ mục, bài gộp nhận lượt hiển thị.

Đây là dạng chuyển hướng phổ biến nhất khi [cập nhật nội dung cũ](/bai-viet/cap-nhat-noi-dung-cu-content-refresh/).

## Tóm tắt những điểm chính

1. Dùng 301 (hoặc 308) cho thay đổi vĩnh viễn; 302, 307 chỉ cho tạm thời.
2. Chuyển hướng một bước, đến trang tương ứng nội dung, đích trả 200.
3. Không chuyển hướng hàng loạt về trang chủ; trang không có thay thế để 404 hoặc 410.
4. Cập nhật liên kết nội bộ và sitemap theo URL mới, giữ chuyển hướng lâu dài.
5. Kiểm tra bằng curl, công cụ crawl và Search Console, nhất là sau khi chuyển website.

## Làm cùng Tấn Phát Digital

Khi thay website, đổi tên miền hay gộp nội dung, [Tấn Phát Digital](https://tanphatdigital.com/vi/services/seo-website) lập bảng chuyển hướng từ dữ liệu Search Console, GA4 và crawl, cấu hình trên máy chủ hoặc framework và kiểm tra sau ra mắt. Xem thêm [thẻ canonical](/bai-viet/the-canonical-dung-dung-loi-thuong-gap/) và [audit SEO website](/bai-viet/audit-seo-website/).
