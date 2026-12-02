---
title: "Cấu trúc URL và sitemap khi thiết kế website chuẩn SEO"
description: "Cách đặt URL, phân cấp thư mục, xây sitemap trang và sitemap XML ngay từ khâu thiết kế website, kèm ví dụ cho website dịch vụ, bán hàng và tin tức."
pubDate: 2026-12-10
category: seo
tags: ["Cấu trúc URL", "Sitemap", "Thiết kế website chuẩn SEO"]
service: web
cover: { id: 10725897, slug: "text-on-computer-monitor-10725897", alt: "Màn hình máy tính hiển thị cấu trúc mã" }
faq:
  - q: "URL có nên chứa từ khóa không?"
    a: "Nên, nếu tự nhiên. URL chứa từ khóa giúp người dùng và Google hiểu nội dung trang, nhưng ảnh hưởng thứ hạng nhỏ. Quan trọng hơn là URL ngắn, ổn định và không đổi sau khi đã được index."
  - q: "Có nên để ngày tháng trong URL bài viết?"
    a: "Không nên với bài kiến thức cập nhật lâu dài, vì khi cập nhật nội dung, URL có năm cũ khiến bài trông lỗi thời. Chỉ hợp lý với website tin tức thời sự."
  - q: "Đổi URL sau khi website đã chạy có sao không?"
    a: "Được nếu có redirect 301 từ URL cũ sang URL mới và cập nhật liên kết nội bộ. Tuy vậy, nên hạn chế vì mỗi lần đổi đều mất một thời gian để Google xử lý lại."
---

URL và sitemap là hai thứ khó sửa nhất sau khi website đã chạy. Đổi URL nghĩa là phải redirect, cập nhật liên kết và chờ Google xử lý lại. Vì vậy chúng nên được quyết định **trước khi thiết kế giao diện**, không phải lúc lập trình viên đang code.

## Hai loại sitemap cần phân biệt

- **Sitemap trang (sơ đồ website):** cây cấu trúc các trang, dùng để lên kế hoạch nội dung và điều hướng. Đây là tài liệu thiết kế.
- **Sitemap XML:** file `sitemap.xml` liệt kê URL để gửi cho Google qua Search Console. Đây là file kỹ thuật, nên được sinh tự động.

Bài này nói về cả hai, theo đúng thứ tự: lên sơ đồ trước, đặt URL, rồi để hệ thống sinh sitemap XML từ đó.

## Nguyên tắc đặt URL

1. **Chữ thường, không dấu, nối bằng gạch ngang.** `/thiet-ke-website-ban-hang/`, không dùng gạch dưới hay khoảng trắng.
2. **Ngắn, mô tả đúng nội dung.** 3–5 từ là đủ. Bỏ từ thừa như "va", "cua", "nhung".
3. **Không chứa tham số động** cho trang cần index: tránh `?id=123`.
4. **Thống nhất dấu `/` cuối.** Chọn có hoặc không, áp dụng toàn website.
5. **Không đổi sau khi xuất bản.** Đây là nguyên tắc quan trọng nhất.

## Có nên dùng thư mục nhiều tầng?

Thư mục giúp Google và người dùng hiểu trang thuộc nhóm nào, nhưng quá nhiều tầng làm URL dài và khó thay đổi cấu trúc về sau.

| Cách đặt | Ưu điểm | Nhược điểm |
|---|---|---|
| `/dich-vu/thiet-ke-website/` | Rõ nhóm, dễ lọc báo cáo theo thư mục | Dài hơn một chút |
| `/thiet-ke-website/` | Ngắn gọn | Khó phân nhóm khi website lớn |
| `/dich-vu/web/thiet-ke/ban-hang/` | Chi tiết | Quá sâu, dễ gãy khi đổi danh mục |

Khuyến nghị: tối đa 2 tầng thư mục cho trang dịch vụ và sản phẩm. Bài viết blog nên để một tầng: `/bai-viet/ten-bai/`, để bài không phụ thuộc chuyên mục. Khi đổi chuyên mục, URL không phải đổi theo.

## Sơ đồ mẫu cho 3 loại website

### Website dịch vụ

```text
/                          Trang chủ
/dich-vu/                  Tổng quan dịch vụ
  /dich-vu/<dich-vu-1>/    Mỗi dịch vụ chính một trang
  /dich-vu/<dich-vu-2>/
/du-an/                    Dự án tiêu biểu
  /du-an/<ten-du-an>/
/bai-viet/<ten-bai>/       Blog kiến thức
/gioi-thieu/  /lien-he/
```

### Website bán hàng

```text
/                          Trang chủ
/<danh-muc>/               Danh mục sản phẩm
/<danh-muc>/<danh-muc-con>/
/san-pham/<ten-san-pham>/  Sản phẩm (không lồng trong danh mục)
/bai-viet/<ten-bai>/
```

Sản phẩm nên có URL độc lập với danh mục, vì một sản phẩm thường thuộc nhiều danh mục. Lồng sản phẩm trong danh mục dễ sinh nhiều URL trùng nội dung. Xem thêm [thiết kế website thương mại điện tử chuẩn SEO](/bai-viet/thiet-ke-website-thuong-mai-dien-tu-chuan-seo/).

### Website tin tức

```text
/<chuyen-muc>/
/<chuyen-muc>/<ten-bai>-<id>/
```

ID ở cuối giúp hệ thống tra cứu nhanh và cho phép sửa tiêu đề mà không gãy link.

## Từ từ khóa đến sơ đồ trang

Mỗi URL nên nhắm vào **một nhóm từ khóa có cùng ý định tìm kiếm**. Nếu hai trang cùng nhắm một ý định, chúng sẽ cạnh tranh nhau (cannibalization). Quy trình:

1. Nhóm từ khóa theo ý định (xem [nghiên cứu từ khóa trước khi thiết kế](/bai-viet/nghien-cuu-tu-khoa-truoc-khi-thiet-ke-website/)).
2. Mỗi nhóm có lượng tìm kiếm và giá trị kinh doanh đủ lớn → một trang riêng.
3. Nhóm nhỏ, hỏi đáp → bài viết blog trỏ về trang chính.
4. Vẽ liên kết: bài viết trỏ lên trang dịch vụ, trang dịch vụ trỏ xuống bài viết hỗ trợ ([cấu trúc silo](/bai-viet/internal-link-cau-truc-silo/)).

## Sitemap XML: những gì cần có

- Chỉ chứa URL trả về mã 200, không bị noindex, là bản canonical.
- `lastmod` là ngày nội dung thực sự thay đổi, không phải ngày build.
- Website trên 50.000 URL thì chia thành nhiều file và dùng sitemap index.
- Khai báo sitemap trong `robots.txt` và gửi trong Search Console.

Website này dùng sitemap tự động từ Astro: mỗi bài mới đăng tự vào sitemap, trang tag được loại ra vì đặt noindex.

## Lỗi URL hay gặp khi audit

- Cùng một trang truy cập được bằng nhiều URL (có và không có `/`, chữ hoa và chữ thường) mà không có canonical.
- URL tiếng Việt có dấu được mã hóa thành chuỗi `%C3%A1...` khi chia sẻ.
- Trang lọc sản phẩm (`?mau=do&size=m`) được index hàng nghìn biến thể.
- Plugin tự thêm `/category/` hoặc ngày tháng vào URL bài viết.

Khi [Tấn Phát Digital thiết kế website](https://tanphatdigital.com/vi/services/dich-vu-thiet-ke-website-tai-ho-chi-minh), sơ đồ trang và danh sách URL được khách hàng duyệt trước bước thiết kế giao diện. Đây là bước 3 trong [quy trình 8 bước](/bai-viet/quy-trinh-thiet-ke-website-chuan-seo/) của chúng tôi.
