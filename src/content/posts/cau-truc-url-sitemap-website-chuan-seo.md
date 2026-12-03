---
title: "Cấu trúc URL và sitemap khi thiết kế website chuẩn SEO"
description: "Cách đặt URL, phân cấp thư mục, xây sơ đồ trang và sitemap XML ngay từ khâu thiết kế website, kèm ví dụ cho website dịch vụ, bán hàng, tin tức, đa ngôn ngữ và các lỗi URL hay gặp khi audit."
pubDate: 2026-12-10
category: seo
tags: ["Cấu trúc URL", "Sitemap", "Thiết kế website chuẩn SEO"]
mainKeyword: "cấu trúc URL chuẩn SEO"
secondaryKeywords: ["sitemap website", "sitemap XML", "sơ đồ website", "cách đặt URL", "URL thân thiện", "kiến trúc website", "cấu trúc website chuẩn SEO"]
service: web
cover: { id: 10725897, slug: "text-on-computer-monitor-10725897", alt: "Màn hình máy tính hiển thị cấu trúc mã" }
faq:
  - q: "URL có nên chứa từ khóa không?"
    a: "Nên, nếu tự nhiên. URL chứa từ khóa giúp người dùng và Google hiểu nội dung trang, nhưng ảnh hưởng thứ hạng nhỏ. Quan trọng hơn là URL ngắn, ổn định và không đổi sau khi đã được index."
  - q: "Có nên để ngày tháng trong URL bài viết?"
    a: "Không nên với bài kiến thức cập nhật lâu dài, vì khi cập nhật nội dung, URL có năm cũ khiến bài trông lỗi thời. Chỉ hợp lý với website tin tức thời sự."
  - q: "Đổi URL sau khi website đã chạy có sao không?"
    a: "Được nếu có redirect 301 từ URL cũ sang URL mới và cập nhật liên kết nội bộ. Tuy vậy, nên hạn chế vì mỗi lần đổi đều mất một thời gian để Google xử lý lại."
  - q: "Website nhỏ có cần sitemap XML không?"
    a: "Website nhỏ, liên kết nội bộ tốt vẫn có thể được Google tìm thấy đầy đủ, nhưng sitemap XML giúp phát hiện trang mới nhanh hơn và cho phép theo dõi trạng thái lập chỉ mục theo sitemap trong Search Console. Nên có."
---

URL và sitemap là hai thứ khó sửa nhất sau khi website đã chạy. Đổi URL nghĩa là phải redirect, cập nhật liên kết nội bộ, liên kết từ mạng xã hội, quảng cáo, và chờ Google xử lý lại. Vì vậy chúng nên được quyết định **trước khi thiết kế giao diện**, không phải lúc lập trình viên đang code và tự đặt đường dẫn.

Bài này hướng dẫn xây **cấu trúc URL chuẩn SEO** và sitemap ngay từ khâu thiết kế: nguyên tắc đặt URL, phân cấp thư mục, sơ đồ mẫu cho các loại website, sitemap XML, và những lỗi chúng tôi gặp nhiều nhất khi audit.

## Hai loại sitemap cần phân biệt

| | Sơ đồ website (sitemap trang) | Sitemap XML |
|---|---|---|
| Là gì | Cây cấu trúc các trang | File liệt kê URL cho công cụ tìm kiếm |
| Dùng cho | Lên kế hoạch nội dung, điều hướng | Gửi cho Google qua Search Console |
| Ai làm | Chuyên viên SEO, UX khi lập kế hoạch | Hệ thống tự sinh |
| Khi nào | Trước thiết kế | Sau khi website chạy |

Thứ tự đúng: lên sơ đồ trang trước, đặt URL cho từng trang, rồi để hệ thống sinh sitemap XML từ đó.

## Kiến trúc website: phẳng hay sâu

**Kiến trúc website** là cách các trang được tổ chức và liên kết với nhau.

- **Kiến trúc phẳng:** hầu hết trang cách trang chủ 1–3 lần bấm. Google thu thập dễ, giá trị liên kết phân bổ tốt.
- **Kiến trúc sâu:** trang quan trọng nằm ở tầng 4, 5, 6. Ít được thu thập, được coi là kém quan trọng.

Mục tiêu: **mọi trang quan trọng cách trang chủ tối đa 3 lần bấm**. Lưu ý độ sâu click (số lần bấm) khác độ sâu thư mục trong URL. Một bài viết có URL một tầng `/bai-viet/ten-bai/` vẫn có thể nằm sâu nếu chỉ tìm được qua phân trang thứ 20 của blog.

## Nguyên tắc đặt URL

1. **Chữ thường, không dấu, nối bằng gạch ngang.** `/thiet-ke-website-ban-hang/`, không dùng gạch dưới, khoảng trắng hay chữ hoa.
2. **Ngắn, mô tả đúng nội dung.** 3–5 từ là đủ. Bỏ từ thừa như "va", "cua", "nhung", "cac".
3. **Không chứa tham số động** cho trang cần index: tránh `?id=123&cat=4`.
4. **Thống nhất dấu `/` cuối.** Chọn có hoặc không, áp dụng toàn website, bản kia chuyển hướng về bản chuẩn.
5. **Không chứa thông tin dễ thay đổi:** năm, giá, số lượng ("top-10-...").
6. **Không đổi sau khi xuất bản.** Đây là nguyên tắc quan trọng nhất.

### Ví dụ tốt và chưa tốt

| Chưa tốt | Tốt hơn | Lý do |
|---|---|---|
| `/index.php?page=dichvu&id=12` | `/dich-vu/thiet-ke-website/` | Có nghĩa, không tham số |
| `/Dich_Vu/Thiet_Ke_Web` | `/dich-vu/thiet-ke-website/` | Chữ thường, gạch ngang |
| `/blog/2024/05/12/top-10-meo-seo-hay-nhat-2024/` | `/bai-viet/meo-seo/` | Bỏ ngày, bỏ số dễ đổi |
| `/thiết-kế-website/` | `/thiet-ke-website/` | Không dấu, tránh chuỗi mã hóa khi chia sẻ |
| `/dich-vu/web/thiet-ke/ban-hang/tphcm/` | `/dich-vu/thiet-ke-website-ban-hang/` | Bớt tầng |

## Có nên dùng thư mục nhiều tầng?

Thư mục giúp Google và người dùng hiểu trang thuộc nhóm nào, giúp lọc báo cáo theo thư mục trong Search Console và Analytics. Nhưng quá nhiều tầng làm URL dài và khó thay đổi cấu trúc về sau.

| Cách đặt | Ưu điểm | Nhược điểm |
|---|---|---|
| `/dich-vu/thiet-ke-website/` | Rõ nhóm, dễ lọc báo cáo | Dài hơn một chút |
| `/thiet-ke-website/` | Ngắn gọn | Khó phân nhóm khi website lớn |
| `/dich-vu/web/thiet-ke/ban-hang/` | Chi tiết | Quá sâu, dễ gãy khi đổi danh mục |

**Khuyến nghị:**

- Trang dịch vụ, danh mục: tối đa 2 tầng.
- Bài viết blog: **một tầng** `/bai-viet/ten-bai/`, không lồng chuyên mục. Khi đổi chuyên mục, URL không phải đổi.
- Sản phẩm: URL độc lập `/san-pham/ten-san-pham/`, không lồng trong danh mục.

## Sơ đồ mẫu cho các loại website

### Website dịch vụ

```text
/                          Trang chủ
/dich-vu/                  Tổng quan dịch vụ
  /dich-vu/<dich-vu-1>/    Mỗi dịch vụ chính một trang
  /dich-vu/<dich-vu-2>/
/du-an/                    Dự án tiêu biểu
  /du-an/<ten-du-an>/
/bai-viet/                 Blog
  /bai-viet/<ten-bai>/
/gioi-thieu/
/lien-he/
```

Mỗi dịch vụ chính có một trang riêng. Xem cách xây nội dung trong bài [thiết kế website cho doanh nghiệp dịch vụ](/bai-viet/thiet-ke-website-chuan-seo-cho-doanh-nghiep-dich-vu/).

### Website bán hàng

```text
/                          Trang chủ
/<danh-muc>/               Danh mục sản phẩm
/<danh-muc>/<danh-muc-con>/
/san-pham/<ten-san-pham>/  Sản phẩm (không lồng trong danh mục)
/bai-viet/<ten-bai>/       Hướng dẫn chọn mua
/chinh-sach/<ten>/         Đổi trả, vận chuyển, bảo hành
```

Sản phẩm nên có URL độc lập với danh mục, vì một sản phẩm thường thuộc nhiều danh mục. Lồng sản phẩm trong danh mục dễ sinh nhiều URL trùng nội dung. Bộ lọc cần được kiểm soát để không sinh hàng nghìn URL. Xem [thiết kế website thương mại điện tử chuẩn SEO](/bai-viet/thiet-ke-website-thuong-mai-dien-tu-chuan-seo/).

### Website tin tức

```text
/<chuyen-muc>/
/<chuyen-muc>/<ten-bai>-<id>/
```

ID ở cuối giúp hệ thống tra cứu nhanh và cho phép sửa tiêu đề mà không gãy link.

### Website đa ngôn ngữ

```text
/vi/dich-vu/thiet-ke-website/
/en/services/web-design/
```

Thư mục ngôn ngữ ở đầu, slug theo ngôn ngữ đó, có hreflang hai chiều. Xem [thiết kế website đa ngôn ngữ chuẩn SEO](/bai-viet/thiet-ke-website-da-ngon-ngu-chuan-seo/).

### Website có nhiều chi nhánh

```text
/chi-nhanh/
/chi-nhanh/<ten-chi-nhanh>/   Mỗi cơ sở thật một trang
```

Chỉ tạo trang cho cơ sở có thật, có nội dung riêng (địa chỉ, giờ mở cửa, đội ngũ, ảnh). Không nhân bản trang cho từng quận chỉ đổi tên địa danh.

## Từ từ khóa đến sơ đồ trang

Mỗi URL nên nhắm vào **một nhóm từ khóa có cùng ý định tìm kiếm**. Nếu hai trang cùng nhắm một ý định, chúng sẽ cạnh tranh nhau. Quy trình:

1. Nhóm từ khóa theo ý định (xem [nghiên cứu từ khóa trước khi thiết kế](/bai-viet/nghien-cuu-tu-khoa-truoc-khi-thiet-ke-website/)).
2. Mỗi nhóm có lượng tìm kiếm và giá trị kinh doanh đủ lớn → một trang riêng.
3. Nhóm nhỏ, hỏi đáp → bài viết blog trỏ về trang chính, hoặc mục FAQ.
4. Vẽ liên kết: bài viết trỏ lên trang dịch vụ, trang dịch vụ trỏ xuống bài viết hỗ trợ ([cấu trúc silo](/bai-viet/internal-link-cau-truc-silo/)).

## Menu, breadcrumb và footer

Sơ đồ trang quyết định điều hướng:

- **Menu chính:** 5–7 mục quan trọng nhất. Menu quá nhiều mục làm loãng sự chú ý và giá trị liên kết.
- **Breadcrumb:** thể hiện vị trí trang trong cấu trúc (Trang chủ / Dịch vụ / Thiết kế website). Giúp người dùng và Google hiểu quan hệ. Nên kèm schema BreadcrumbList.
- **Footer:** liên kết đến dịch vụ chính, chính sách, liên hệ. Không nhồi hàng chục từ khóa.

## Sitemap XML: những gì cần có

- Chỉ chứa URL **trả về mã 200, không bị noindex, là bản canonical**.
- `lastmod` là ngày nội dung **thực sự** thay đổi, không phải ngày build lại website.
- Website trên 50.000 URL hoặc file quá lớn thì chia thành nhiều file và dùng sitemap index.
- Có thể chia sitemap theo loại trang (dịch vụ, bài viết, sản phẩm) để dễ theo dõi trạng thái lập chỉ mục từng nhóm trong Search Console.
- Khai báo sitemap trong `robots.txt` và gửi trong Search Console. Nên gửi cả cho Bing Webmaster Tools.

### Không nên đưa vào sitemap

- Trang tag, trang tác giả mỏng, trang lưu trữ theo ngày.
- URL bộ lọc, phân trang, kết quả tìm kiếm nội bộ.
- Trang cảm ơn, trang giỏ hàng, trang tài khoản.
- URL đã chuyển hướng hoặc trả về lỗi.

Website kiến thức bạn đang đọc dùng sitemap tự động từ Astro: mỗi bài mới đăng tự vào sitemap, trang tag được loại ra vì đặt noindex.

## Lỗi URL hay gặp khi audit

| Lỗi | Hậu quả | Cách sửa |
|---|---|---|
| Cùng trang truy cập bằng nhiều URL (có/không `/`, chữ hoa/thường, `www`) | Trùng lặp, phân tán tín hiệu | Redirect 301 về một bản, canonical |
| URL tiếng Việt có dấu | Chuỗi `%C3%A1...` khi chia sẻ, dễ lỗi | Slug không dấu |
| Trang lọc sản phẩm được index hàng nghìn biến thể | Lãng phí thu thập, nội dung mỏng | Canonical, không đưa vào sitemap |
| Plugin tự thêm `/category/`, ngày tháng vào URL | URL dài, gãy khi đổi chuyên mục | Cấu hình permalink từ đầu |
| Đổi URL khi thiết kế lại mà không redirect | Mất thứ hạng | Bản đồ redirect 301 |
| Sitemap chứa URL 404, noindex | Tín hiệu kém, khó theo dõi | Sitemap tự sinh có lọc |
| Liên kết nội bộ trỏ qua redirect | Chậm, lãng phí | Cập nhật link trỏ thẳng URL đích |

Nếu đang thay website cũ, bản đồ URL cũ sang URL mới là việc bắt buộc. Xem [chuyển website cũ sang mới không mất SEO](/bai-viet/chuyen-website-cu-sang-moi-khong-mat-seo/).

## Cấu trúc URL và liên kết nội bộ đi cùng nhau

URL đẹp chưa đủ. Một trang có URL chuẩn nhưng không có liên kết nào trỏ tới vẫn là trang mồ côi, rất khó được thu thập và xếp hạng. Khi chốt sơ đồ trang, hãy vẽ luôn đường liên kết:

- **Trang chủ** liên kết đến các trang dịch vụ chính và trang danh mục.
- **Trang dịch vụ** liên kết xuống các bài viết hỗ trợ và dự án liên quan, liên kết ngang sang dịch vụ bổ trợ.
- **Bài viết** liên kết lên trang dịch vụ phù hợp nhất, liên kết ngang sang 2–4 bài cùng chủ đề.
- **Dự án** liên kết đến dịch vụ đã thực hiện.

Bố cục này tạo thành các cụm chủ đề rõ ràng. Google hiểu được trang nào là trang trung tâm của mỗi chủ đề, và người đọc luôn có bước tiếp theo hợp lý. Xem cách triển khai chi tiết trong bài [internal link và cấu trúc silo](/bai-viet/internal-link-cau-truc-silo/) và [content pillar và cluster](/bai-viet/content-seo-pillar-cluster/).

## Khi website lớn dần lên

Cấu trúc tốt phải chịu được việc mở rộng mà không phải đổi URL cũ:

- **Thêm dịch vụ mới:** thêm trang con trong `/dich-vu/`, không đổi trang cũ.
- **Thêm chuyên mục blog:** nhờ bài viết có URL một tầng, chuyên mục mới không ảnh hưởng URL bài cũ.
- **Thêm ngôn ngữ:** nếu ngay từ đầu đã dùng `/vi/`, thêm `/en/` rất đơn giản. Nếu website tiếng Việt nằm ở gốc, vẫn thêm được `/en/` nhưng cần cấu hình hreflang cẩn thận.
- **Gộp hoặc tách dịch vụ:** dùng redirect 301 từ trang cũ sang trang mới có nội dung tương ứng nhất.

Nguyên tắc chung: URL đã xuất bản là một cam kết. Hãy thiết kế để không phải phá vỡ cam kết đó.

## Checklist trước khi chốt sơ đồ trang

- [ ] Mỗi nhóm từ khóa quan trọng có một URL, không có hai URL cùng ý định.
- [ ] Mọi trang quan trọng cách trang chủ tối đa 3 lần bấm.
- [ ] URL chữ thường, không dấu, gạch ngang, ngắn gọn.
- [ ] Thống nhất dấu `/` cuối.
- [ ] Bài viết và sản phẩm có URL độc lập với chuyên mục, danh mục.
- [ ] Đã có bản đồ redirect nếu thay website cũ.
- [ ] Đã quyết định loại trang nào noindex, loại nào vào sitemap.

## Tóm tắt những điểm chính

1. Quyết định cấu trúc URL trước khi xây website, vì đổi URL sau này luôn tốn công chuyển hướng và có rủi ro mất thứ hạng.
2. URL ngắn, không dấu, chữ thường, phản ánh nội dung; dấu gạch chéo cuối dùng nhất quán.
3. Sitemap chỉ chứa URL chuẩn, trả về 200, cho phép lập chỉ mục, với ngày cập nhật thật.
4. Sitemap hỗ trợ khám phá URL, nhưng không thay thế liên kết nội bộ.
5. Theo dõi tỉ lệ URL được lập chỉ mục theo từng sitemap để phát hiện sớm nhóm trang có vấn đề.

## Làm cùng Tấn Phát Digital

Khi [Tấn Phát Digital thiết kế website](https://tanphatdigital.com/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh), sơ đồ trang và danh sách URL được khách hàng duyệt trước bước thiết kế giao diện. Đây là bước 3 trong [quy trình 8 bước](/bai-viet/quy-trinh-thiet-ke-website-chuan-seo/) của chúng tôi. Với website đang chạy gặp vấn đề cấu trúc URL hoặc lập chỉ mục, [dịch vụ SEO website](https://tanphatdigital.com/vi/services/seo-website) có thể audit và đề xuất phương án sửa an toàn.
