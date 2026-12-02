---
title: "Thiết kế website thương mại điện tử chuẩn SEO: danh mục, sản phẩm và bộ lọc"
description: "Những điểm khác biệt khi làm SEO cho website bán hàng: cấu trúc danh mục, trang sản phẩm, bộ lọc, phân trang, schema Product và sản phẩm hết hàng."
pubDate: 2026-12-21
category: seo
tags: ["Thương mại điện tử", "SEO sản phẩm", "Thiết kế website chuẩn SEO"]
service: ecommerce
cover: { id: 6214152, slug: "a-close-up-shot-of-a-digital-tablet-beside-credit-cards-6214152", alt: "Máy tính bảng và thẻ thanh toán" }
faq:
  - q: "Mô tả sản phẩm copy từ nhà cung cấp có sao không?"
    a: "Không bị phạt, nhưng khó xếp hạng vì hàng trăm website khác có cùng nội dung. Nên viết lại phần mô tả chính, thêm thông tin riêng như kinh nghiệm sử dụng, câu hỏi khách hay hỏi, ảnh thật."
  - q: "Sản phẩm hết hàng thì xóa trang hay giữ?"
    a: "Hết hàng tạm thời thì giữ trang, ghi rõ tình trạng và gợi ý sản phẩm thay thế. Ngừng kinh doanh vĩnh viễn thì redirect 301 về sản phẩm thay thế hoặc danh mục gần nhất nếu trang có traffic, backlink."
---

Website bán hàng có hàng trăm đến hàng nghìn URL được sinh tự động từ danh mục, sản phẩm và bộ lọc. Nếu không kiểm soát từ khâu thiết kế, Google sẽ tốn công thu thập hàng nghìn trang lọc vô nghĩa trong khi trang sản phẩm chính lại không được index. Bài này tập trung vào những gì khác biệt so với website giới thiệu doanh nghiệp.

## Trang danh mục mới là trang kiếm tiền từ SEO

Nhiều người nghĩ trang sản phẩm là nơi đón khách từ Google. Thực tế, những truy vấn có lượng tìm lớn thường mang tính danh mục: "giày chạy bộ nam", "máy lọc nước gia đình". Trang danh mục cần:

- **Tên danh mục theo cách khách tìm**, không theo mã nội bộ.
- **Đoạn mô tả ngắn ở đầu** và phần nội dung hướng dẫn chọn mua ở cuối danh sách.
- **Danh mục con** cho các nhóm có lượng tìm riêng (theo đối tượng, công dụng, thương hiệu).
- **Liên kết đến bài viết hướng dẫn** liên quan.

## Trang sản phẩm

| Thành phần | Yêu cầu |
|---|---|
| Tên sản phẩm (H1) | Tên đầy đủ: thương hiệu + dòng + thông số chính |
| Ảnh | Nhiều góc, ảnh thật, nén tốt, alt mô tả |
| Giá và tình trạng | Hiển thị bằng HTML, khớp với schema |
| Mô tả | Viết riêng, nói về lợi ích và cách dùng, không chỉ thông số |
| Thông số | Dạng bảng |
| Đánh giá | Từ người mua thật |
| Câu hỏi thường gặp | Bảo hành, vận chuyển, đổi trả |
| Sản phẩm liên quan | Liên kết nội bộ theo ngữ cảnh |

### Schema Product

Mỗi trang sản phẩm nên có `Product` kèm `Offer` (giá, tiền tệ, tình trạng còn hàng) và `AggregateRating` nếu có đánh giá thật hiển thị trên trang. Giá trong schema phải khớp giá trên trang. Chi tiết trong bài [schema markup cho website doanh nghiệp](/bai-viet/schema-markup-cho-website-doanh-nghiep/).

Ngoài ra, khai báo sản phẩm qua **Google Merchant Center** giúp sản phẩm xuất hiện ở tab Mua sắm và trong các câu trả lời AI của Google.

## Bộ lọc: nguồn sinh trang rác lớn nhất

Mỗi tổ hợp bộ lọc (màu × size × giá × thương hiệu) có thể sinh một URL riêng. Một danh mục 10 bộ lọc dễ tạo ra hàng chục nghìn URL gần như trùng nhau.

Cách xử lý:

1. **Chọn vài tổ hợp có lượng tìm kiếm thật** (ví dụ "giày chạy bộ nam Nike") → làm thành trang danh mục con có URL đẹp, nội dung riêng, được index.
2. **Các tổ hợp còn lại:** canonical về danh mục gốc, hoặc dùng tham số không cho index.
3. **Không đưa URL bộ lọc vào sitemap.**
4. Với website rất lớn, cân nhắc không cho thu thập các tham số lọc không giá trị để tiết kiệm ngân sách thu thập.

## Phân trang

- Mỗi trang phân trang có URL riêng, tự canonical về chính nó (không canonical tất cả về trang 1).
- Sản phẩm ở trang sâu vẫn cần được liên kết từ nơi khác (danh mục con, sản phẩm liên quan) để Google tìm thấy.

## Tốc độ cho website nhiều ảnh

- Ảnh định dạng WebP/AVIF, nhiều kích thước qua `srcset`.
- Lazy-load ảnh dưới màn hình đầu, nhưng **không** lazy-load ảnh sản phẩm chính.
- CDN cho ảnh.
- Hạn chế app và plugin bên thứ ba trên trang sản phẩm.

Xem thêm [Core Web Vitals](/bai-viet/core-web-vitals-do-va-toi-uu/) và [chọn hạ tầng cho website](/bai-viet/chon-hosting-vps-cho-website-doanh-nghiep/).

## Kết nối vận hành

Website bán hàng hiệu quả không đứng một mình. Đơn hàng, tồn kho, khách hàng cần đồng bộ với hệ thống quản lý, sàn thương mại điện tử và đơn vị vận chuyển. Báo cáo doanh thu nên có trên một [dashboard bán hàng thời gian thực](/bai-viet/dashboard-ban-hang-thoi-gian-thuc/) thay vì xuất Excel thủ công.

## Checklist trước khi ra mắt

- [ ] Mỗi danh mục có tên, mô tả và URL theo từ khóa.
- [ ] Trang sản phẩm có schema Product hợp lệ.
- [ ] URL bộ lọc không nằm trong sitemap, có canonical.
- [ ] Sản phẩm hết hàng có quy tắc xử lý rõ ràng.
- [ ] Thanh toán, email xác nhận, theo dõi chuyển đổi hoạt động.

[Gói website thương mại điện tử của Tấn Phát Digital](https://tanphatdigital.com/vi/services/goi-website-thuong-mai-dien-tu) được thiết kế với cấu trúc danh mục từ nghiên cứu từ khóa, tích hợp thanh toán Momo, VNPay, Stripe và quản lý đơn, kho tập trung.
