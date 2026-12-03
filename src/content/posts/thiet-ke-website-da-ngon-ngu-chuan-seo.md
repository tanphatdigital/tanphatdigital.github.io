---
title: "Thiết kế website đa ngôn ngữ chuẩn SEO: cấu trúc URL, hreflang, dịch nội dung và vận hành"
description: "Hướng dẫn website đa ngôn ngữ chuẩn SEO: chọn cấu trúc URL, cài hreflang đúng, dịch và bản địa hóa nội dung, chuyển ngôn ngữ, sitemap, schema, đo lường từng thị trường và lỗi thường gặp."
pubDate: 2026-12-23
category: cong-nghe-web
tags: ["Website đa ngôn ngữ", "Hreflang", "SEO quốc tế"]
mainKeyword: "thiết kế website đa ngôn ngữ chuẩn SEO"
secondaryKeywords: ["website song ngữ", "hreflang", "SEO quốc tế", "website tiếng Anh cho doanh nghiệp Việt", "bản địa hóa website", "cấu trúc URL đa ngôn ngữ"]
service: web
cover: { id: 326503, slug: "two-imac-s-with-keyboard-and-phones-on-desk-326503", alt: "Hai màn hình hiển thị website nhiều ngôn ngữ" }
faq:
  - q: "Nên dùng thư mục con, tên miền phụ hay tên miền riêng cho từng ngôn ngữ?"
    a: "Với phần lớn doanh nghiệp Việt, thư mục con (example.com/en/) là lựa chọn cân bằng nhất: dễ quản lý, tận dụng uy tín tên miền chính. Tên miền riêng theo quốc gia phù hợp khi có pháp nhân, hoạt động thật ở thị trường đó."
  - q: "Dùng Google Translate tự động có được không?"
    a: "Dịch máy chưa qua biên tập thường kém chất lượng, có thể bị coi là nội dung tự động giá trị thấp và làm mất uy tín với khách nước ngoài. Có thể dùng máy dịch làm bản nháp, nhưng cần người hiểu ngôn ngữ và ngành biên tập."
  - q: "Có nên tự động chuyển hướng theo vị trí hoặc ngôn ngữ trình duyệt không?"
    a: "Không nên chuyển hướng bắt buộc. Googlebot thường thu thập từ một khu vực, chuyển hướng tự động có thể khiến bot không thấy các phiên bản khác. Hãy gợi ý ngôn ngữ bằng một thanh thông báo và để người dùng chọn."
  - q: "Mọi trang có cần dịch không?"
    a: "Không bắt buộc. Dịch các trang quan trọng cho thị trường đó trước. Trang chưa dịch thì không khai báo hreflang cho ngôn ngữ đó."
---

Doanh nghiệp Việt làm website đa ngôn ngữ vì nhiều lý do: xuất khẩu, du lịch, khách hàng là doanh nghiệp nước ngoài tại Việt Nam, gọi vốn, tuyển dụng quốc tế. Nhưng phần lớn website song ngữ có phiên bản tiếng Anh gần như không mang về khách nào từ Google: URL lộn xộn, hreflang sai hoặc thiếu, nội dung dịch máy, trang tiếng Anh chỉ có một nửa nội dung.

Bài này hướng dẫn **thiết kế website đa ngôn ngữ chuẩn SEO** từ quyết định kiến trúc đến vận hành hằng ngày.

## Bước 0: Xác định mục tiêu từng ngôn ngữ

Trước khi chọn kỹ thuật, trả lời:

- **Ngôn ngữ hay thị trường?** Tiếng Anh cho khách quốc tế nói chung, hay riêng cho thị trường Mỹ, Úc, Singapore? Sự khác biệt quyết định cách khai báo hreflang và nội dung.
- **Khách ở thị trường đó tìm gì?** Nghiên cứu từ khóa bằng ngôn ngữ đó, không dịch từ khóa tiếng Việt.
- **Ai sẽ tiếp nhận khách?** Có người trả lời email, điện thoại bằng ngôn ngữ đó không?
- **Trang nào cần có?** Thường bắt đầu với trang chủ, giới thiệu, dịch vụ chính, dự án, liên hệ.

Website tiếng Anh không ai trả lời khách bằng tiếng Anh sẽ gây hại cho thương hiệu nhiều hơn không có.

## Bước 1: Chọn cấu trúc URL

| Cấu trúc | Ví dụ | Ưu | Nhược |
|---|---|---|---|
| Thư mục con | example.com/en/ | Dễ quản lý, chung uy tín tên miền, một hosting | Tín hiệu quốc gia yếu hơn tên miền quốc gia |
| Tên miền phụ | en.example.com | Tách biệt kỹ thuật | Quản lý phức tạp hơn |
| Tên miền quốc gia | example.co.uk, example.jp | Tín hiệu thị trường rõ | Chi phí, quản lý nhiều website, uy tín tách rời |
| Tham số | example.com/?lang=en | | Không khuyến nghị |
| Cùng URL, đổi theo cookie | | | Google không thấy các phiên bản, không nên dùng |

**Khuyến nghị cho phần lớn doanh nghiệp Việt:** thư mục con. Ví dụ:

```text
example.com/              → tiếng Việt (mặc định)
example.com/en/           → tiếng Anh
example.com/ja/           → tiếng Nhật
```

Hoặc đặt cả tiếng Việt trong thư mục `/vi/` để cấu trúc đồng đều. Quan trọng là **mỗi phiên bản ngôn ngữ có URL riêng, cố định**.

### Slug theo ngôn ngữ

Đường dẫn nên dùng từ ngữ của ngôn ngữ đó:

```text
/vi/dich-vu/thiet-ke-website/
/en/services/website-design/
```

Slug tiếng Anh giúp người dùng và công cụ tìm kiếm hiểu nội dung, tốt hơn giữ slug tiếng Việt không dấu trong phiên bản tiếng Anh.

## Bước 2: Cài hreflang đúng

Hreflang cho Google biết các trang là phiên bản ngôn ngữ của nhau, để hiển thị đúng phiên bản cho đúng người dùng.

```html
<link rel="alternate" hreflang="vi" href="https://example.com/vi/dich-vu/thiet-ke-website/" />
<link rel="alternate" hreflang="en" href="https://example.com/en/services/website-design/" />
<link rel="alternate" hreflang="x-default" href="https://example.com/en/services/website-design/" />
```

### Quy tắc

- **Mỗi trang khai báo chính nó và mọi phiên bản tương ứng.**
- **Khai báo hai chiều:** trang A trỏ đến B thì B phải trỏ lại A. Thiếu chiều ngược lại, Google có thể bỏ qua.
- **URL tuyệt đối,** trả về 200, là URL chuẩn (canonical) của chính nó.
- **Mã đúng chuẩn:** ngôn ngữ theo ISO 639-1 (`vi`, `en`, `ja`), có thể kèm vùng theo ISO 3166-1 (`en-US`, `en-SG`). Sai phổ biến: `en-UK` (đúng là `en-GB`), `vn` (đúng là `vi`).
- **x-default** cho trang mặc định khi không có phiên bản phù hợp (thường là trang chọn ngôn ngữ hoặc phiên bản tiếng Anh).
- **Canonical của mỗi phiên bản trỏ về chính nó**, không trỏ tất cả về bản tiếng Việt. Đây là lỗi rất phổ biến, khiến các phiên bản khác không được lập chỉ mục.

### Cách khai báo

- **Thẻ trong `<head>`:** phổ biến nhất.
- **Trong sitemap XML:** phù hợp website lớn.
- **HTTP header:** cho file PDF.

Chọn một cách và làm nhất quán. Kiểm tra bằng công cụ crawl có tính năng kiểm tra hreflang.

## Bước 3: Dịch và bản địa hóa nội dung

### Dịch máy hay người dịch

- Dịch máy chưa biên tập: rủi ro chất lượng, có thể bị đánh giá là nội dung tự động giá trị thấp.
- Quy trình thực tế: dịch máy hoặc AI làm bản nháp → **người hiểu ngôn ngữ và ngành biên tập** → người trong doanh nghiệp kiểm tra thuật ngữ, thông tin.

### Bản địa hóa, không chỉ dịch

- **Từ khóa theo ngôn ngữ đích:** người Anh tìm "web design agency Vietnam", không tìm bản dịch từng chữ của "công ty thiết kế website".
- **Đơn vị, tiền tệ, định dạng ngày, số điện thoại** theo thói quen thị trường. Có thể hiển thị giá bằng USD cho khách quốc tế.
- **Ví dụ, dự án, chứng nhận** phù hợp với khách nước ngoài: khách quốc tế quan tâm kinh nghiệm làm việc với đối tác nước ngoài, quy trình bằng tiếng Anh, múi giờ.
- **Kênh liên hệ quen thuộc:** khách quốc tế dùng email, WhatsApp, LinkedIn nhiều hơn Zalo.
- **Thông tin pháp lý:** chính sách bảo mật, điều khoản bằng ngôn ngữ đó.

### Metadata

Title, meta description, alt ảnh, nội dung schema phải được dịch, không để tiếng Việt trên trang tiếng Anh.

## Bước 4: Bộ chuyển ngôn ngữ

- **Hiển thị rõ** ở đầu trang (và chân trang).
- **Ghi tên ngôn ngữ bằng chính ngôn ngữ đó** ("Tiếng Việt", "English", "日本語"), không chỉ dùng cờ (cờ là quốc gia, không phải ngôn ngữ).
- **Chuyển đến đúng trang tương ứng**, không về trang chủ.
- Trang chưa có bản dịch: ẩn lựa chọn hoặc dẫn đến trang gần nhất kèm thông báo.
- **Không chuyển hướng tự động bắt buộc** theo IP hoặc ngôn ngữ trình duyệt. Có thể hiện thanh gợi ý "This page is available in English".

## Bước 5: Kỹ thuật khác

- **Thuộc tính `lang`** trên thẻ `<html>` đúng ngôn ngữ của trang.
- **Sitemap** chứa mọi phiên bản, có thể kèm hreflang.
- **Schema** theo ngôn ngữ, `inLanguage` cho bài viết.
- **Font** hỗ trợ ký tự của ngôn ngữ (tiếng Nhật, tiếng Hàn, tiếng Trung cần font riêng, chú ý dung lượng).
- **Tốc độ cho khách quốc tế:** CDN có điểm phân phối gần thị trường đích. Hosting đặt tại Việt Nam có thể chậm với khách ở Mỹ, châu Âu nếu không có CDN.
- **CMS hỗ trợ đa ngôn ngữ gốc:** liên kết các bản dịch của cùng một trang, quản lý trạng thái dịch.

Với Next.js, tính năng định tuyến quốc tế hóa và thư viện i18n giúp quản lý URL và hreflang. Với WordPress, các plugin đa ngôn ngữ phổ biến hỗ trợ hreflang tự động, cần kiểm tra cấu hình canonical. Xem [Next.js hay WordPress](/bai-viet/nextjs-hay-wordpress-cho-website-doanh-nghiep/).

## Bước 6: Đo lường từng thị trường

- **Search Console:** lọc theo thư mục `/en/`, theo quốc gia; báo cáo hiệu suất theo ngôn ngữ.
- **GA4:** phân tích theo ngôn ngữ trang, quốc gia; chuyển đổi theo phiên bản.
- **Form liên hệ** ghi nhận ngôn ngữ, quốc gia để biết lead từ thị trường nào.
- **Thứ hạng từ khóa** theo từng thị trường, đo từ vị trí của thị trường đó.

## Quy trình vận hành nội dung đa ngôn ngữ

Ra mắt website đa ngôn ngữ chỉ là bắt đầu. Khó khăn thường đến sau vài tháng, khi bản tiếng Việt được cập nhật mà bản tiếng Anh bị bỏ quên.

- **Quy định ngôn ngữ gốc:** nội dung viết ở ngôn ngữ nào trước, các ngôn ngữ khác dịch theo.
- **Trạng thái dịch trong CMS:** mỗi trang có trạng thái "đã dịch", "cần cập nhật", "chưa dịch". Khi bản gốc thay đổi, bản dịch tự chuyển sang "cần cập nhật".
- **Bảng thuật ngữ:** tên dịch vụ, tên sản phẩm, thuật ngữ ngành được dịch thống nhất.
- **Người chịu trách nhiệm** cho từng ngôn ngữ.
- **Rà soát định kỳ:** giá, chính sách, thông tin liên hệ khớp giữa các phiên bản.

### Blog có cần dịch toàn bộ không?

Không cần. Chọn bài phù hợp với thị trường đích, hoặc viết bài riêng cho thị trường đó dựa trên nghiên cứu từ khóa của họ. Một bài viết riêng cho khách quốc tế về "cách làm việc với đối tác phát triển phần mềm ở Việt Nam" có giá trị hơn bản dịch của một bài viết cho khách trong nước.

## Chi phí cần tính

| Hạng mục | Ghi chú |
|---|---|
| Kiến trúc, lập trình đa ngôn ngữ | Rẻ nhất khi làm từ đầu, đắt hơn khi thêm vào website có sẵn |
| Nghiên cứu từ khóa từng thị trường | |
| Dịch và biên tập nội dung | Theo số trang, độ chuyên môn |
| Cập nhật nội dung liên tục | Thường bị bỏ quên khi lập ngân sách |
| Nhân sự tiếp nhận khách | Bằng ngôn ngữ đó |

## Ví dụ: agency Việt Nam làm website tiếng Anh

Mục tiêu: nhận dự án từ doanh nghiệp nước ngoài cần đối tác phát triển phần mềm tại Việt Nam.

- **Cấu trúc:** `/en/` thư mục con, slug tiếng Anh.
- **Trang ưu tiên:** trang chủ, dịch vụ (web development, CRM development), dự án với khách quốc tế, quy trình làm việc từ xa, giá tham khảo theo USD, liên hệ.
- **Từ khóa:** "web development company Vietnam", "offshore web development Vietnam", "custom CRM development".
- **Nội dung bản địa hóa:** múi giờ làm việc chồng lấn, công cụ quản lý dự án, hợp đồng, phương thức thanh toán quốc tế.
- **Liên hệ:** email, đặt lịch họp trực tuyến, WhatsApp.
- **Đo lường:** lead từ `/en/`, theo quốc gia.

## Lỗi thường gặp

1. **Canonical của mọi phiên bản trỏ về bản tiếng Việt.**
2. **Hreflang thiếu chiều ngược lại** hoặc sai mã (`vn`, `en-UK`).
3. **Đổi ngôn ngữ bằng JavaScript, cùng một URL.**
4. **Dịch máy không biên tập.**
5. **Chỉ dịch phần thân, để title, menu, chân trang tiếng Việt.**
6. **Chuyển hướng tự động theo IP**, khóa người dùng và bot trong một phiên bản.
7. **Dùng cờ quốc gia để chọn ngôn ngữ.**
8. **Không có người tiếp nhận khách** bằng ngôn ngữ đó.
9. **Trang tiếng Anh ít nội dung hơn hẳn**, không thể cạnh tranh.

## Checklist

- [ ] Mỗi ngôn ngữ có URL riêng, cấu trúc thống nhất.
- [ ] Slug theo ngôn ngữ đích.
- [ ] Hreflang hai chiều, mã đúng, có x-default.
- [ ] Canonical mỗi phiên bản trỏ về chính nó.
- [ ] `lang` trên thẻ html đúng.
- [ ] Title, description, alt, schema đã dịch.
- [ ] Nội dung do người biên tập, từ khóa nghiên cứu theo thị trường.
- [ ] Bộ chuyển ngôn ngữ dẫn đến trang tương ứng.
- [ ] Không chuyển hướng tự động bắt buộc.
- [ ] Sitemap chứa mọi phiên bản.
- [ ] Đo lường tách theo ngôn ngữ, quốc gia.

## Tóm tắt những điểm chính

1. Mỗi ngôn ngữ có URL riêng, thư mục con là lựa chọn cân bằng cho đa số doanh nghiệp Việt.
2. Hreflang hai chiều, mã đúng chuẩn, canonical mỗi phiên bản trỏ về chính nó.
3. Bản địa hóa, nghiên cứu từ khóa theo thị trường, không chỉ dịch từng chữ.
4. Không chuyển hướng tự động bắt buộc theo IP hay ngôn ngữ trình duyệt.
5. Phải có người tiếp nhận khách bằng ngôn ngữ đó, và quy trình cập nhật bản dịch.

## Làm cùng Tấn Phát Digital

[Tấn Phát Digital thiết kế website](https://tanphatdigital.com/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh) đa ngôn ngữ với cấu trúc URL, hreflang và canonical đúng chuẩn ngay từ đầu, hỗ trợ quy trình dịch và biên tập nội dung. Website chính của chúng tôi cũng vận hành song ngữ Việt – Anh. Với website đã có và muốn thêm ngôn ngữ, xem [chuyển website cũ sang mới không mất SEO](/bai-viet/chuyen-website-cu-sang-moi-khong-mat-seo/) và [dịch vụ thiết kế website chuẩn SEO](/bai-viet/dich-vu-thiet-ke-website-chuan-seo/).
