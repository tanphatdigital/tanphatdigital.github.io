---
title: "Dashboard marketing hợp nhất: gom Google Ads, Facebook, TikTok, SEO và CRM vào một màn hình"
description: "Cách xây dashboard marketing đo đến tận doanh thu: chuẩn hóa UTM, kết nối nền tảng quảng cáo, Search Console, GA4 và CRM, các chỉ số CAC, ROAS theo khách hàng thật."
pubDate: 2026-12-18
category: crm-dashboard
tags: ["Dashboard marketing", "UTM", "Đo lường quảng cáo"]
service: crm
cover: { id: 12969403, slug: "close-up-shot-of-a-laptop-computer-12969403", alt: "Laptop hiển thị số liệu marketing" }
faq:
  - q: "Vì sao số chuyển đổi trên Facebook và Google Analytics khác nhau?"
    a: "Mỗi nền tảng dùng mô hình phân bổ, cửa sổ chuyển đổi và cách ghi nhận khác nhau, và mỗi nền tảng có xu hướng ghi công cho chính nó. Dashboard hợp nhất nên dùng một nguồn sự thật thống nhất, tốt nhất là CRM."
  - q: "Doanh nghiệp nhỏ có cần dashboard marketing không?"
    a: "Nếu chạy quảng cáo trên từ hai kênh trở lên, một dashboard đơn giản trên Looker Studio đã giúp tiết kiệm nhiều giờ tổng hợp và tránh phân bổ ngân sách sai."
---

Đội marketing thường phải mở 5–6 tab mỗi sáng: Google Ads, Meta Ads Manager, TikTok Ads, Google Analytics, Search Console, và file Excel lead từ đội sale. Mỗi nơi một con số, mỗi nơi tự nhận công. Dashboard marketing hợp nhất gom tất cả về một màn hình và, quan trọng hơn, **đo đến doanh thu thật** thay vì dừng ở lượt nhấp.

## Câu hỏi dashboard cần trả lời

1. Tháng này chi bao nhiêu, ở kênh nào?
2. Mỗi kênh mang về bao nhiêu lead, chi phí mỗi lead bao nhiêu?
3. **Bao nhiêu lead trong đó trở thành khách hàng, doanh thu bao nhiêu?**
4. Kênh nào đáng tăng ngân sách, kênh nào nên giảm?

Câu hỏi số 3 là điểm khác biệt giữa dashboard thường và dashboard hữu ích.

## Nền móng: chuẩn hóa UTM

Mọi link quảng cáo, bài đăng, email đều cần tham số UTM thống nhất:

| Tham số | Quy ước ví dụ |
|---|---|
| `utm_source` | google, facebook, tiktok, zalo, newsletter |
| `utm_medium` | cpc, paid_social, organic_social, email |
| `utm_campaign` | tên-chiến-dịch-thang-nam, chữ thường, không dấu |
| `utm_content` | tên mẫu quảng cáo hoặc vị trí |

Viết quy ước thành tài liệu, dùng một bảng tạo link chung. "Facebook", "facebook", "fb" là ba nguồn khác nhau trong báo cáo.

## Nguồn dữ liệu cần kết nối

- **Nền tảng quảng cáo:** chi phí, hiển thị, nhấp theo chiến dịch.
- **Google Analytics 4:** phiên truy cập, sự kiện chuyển đổi theo nguồn.
- **Google Search Console:** lượt hiển thị, nhấp từ tìm kiếm tự nhiên theo truy vấn và trang, gồm cả báo cáo hiệu suất trong các tính năng AI tạo sinh. Xem [đo lường hiệu quả GEO](/bai-viet/do-luong-hieu-qua-geo/).
- **CRM:** lead kèm nguồn UTM, trạng thái, doanh thu khi chốt.

Website cần lưu UTM vào form khi khách gửi, để thông tin nguồn đi theo lead vào CRM. Xem [tích hợp CRM với website](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

## Bộ chỉ số gợi ý

| Chỉ số | Công thức | Ý nghĩa |
|---|---|---|
| CPL | Chi phí / số lead | Chi phí thu hút một lead |
| Tỉ lệ lead hợp lệ | Lead đủ điều kiện / tổng lead | Chất lượng lead theo kênh |
| CAC | Chi phí / số khách hàng mới | Chi phí có một khách hàng |
| ROAS theo doanh thu thật | Doanh thu chốt từ kênh / chi phí kênh | Hiệu quả thật, không theo nền tảng tự báo |
| Thời gian chuyển đổi | Từ lead đến chốt | Kênh nào ra khách nhanh |
| Traffic tự nhiên | Nhấp từ Search Console | Tăng trưởng của SEO theo thời gian |

## Bố cục màn hình

- **Hàng trên:** tổng chi phí, tổng lead, khách hàng mới, CAC, doanh thu từ marketing.
- **Bảng theo kênh:** chi phí → lead → lead hợp lệ → khách hàng → doanh thu → ROAS.
- **Xu hướng theo tuần** của chi phí và CAC.
- **Bảng chiến dịch** có thể sắp xếp theo CAC để tìm chiến dịch cần tắt.

Áp dụng [nguyên tắc thiết kế dashboard dễ đọc](/bai-viet/nguyen-tac-thiet-ke-dashboard-de-doc/) để màn hình không quá tải.

## Công cụ

- **Looker Studio** kết nối tốt với Google Ads, GA4, Search Console và Google Sheets. Với Meta, TikTok thường cần trình kết nối bên thứ ba hoặc đưa dữ liệu vào kho dữ liệu trước.
- **Dashboard may đo** khi cần kết hợp chặt với CRM may đo, có phân quyền cho từng đội, hoặc cần tính toán đặc thù.

So sánh chi tiết tại [dashboard may đo hay Power BI, Looker Studio](/bai-viet/dashboard-may-do-hay-power-bi-looker-studio/).

## Gửi kết quả ngược lại nền tảng quảng cáo

Khi CRM biết lead nào thành khách hàng, có thể gửi dữ liệu chuyển đổi đó ngược lại Google Ads và Meta. Thuật toán quảng cáo sẽ tối ưu để tìm người giống khách hàng thật, không chỉ người hay điền form. Với các ngành có nhiều lead rác, đây thường là thay đổi cải thiện hiệu quả quảng cáo rõ nhất.

## Lỗi hay gặp

- Không lưu UTM vào CRM, nên không bao giờ đo được doanh thu theo kênh.
- So sánh số chuyển đổi do từng nền tảng tự báo cáo, cộng lại vượt tổng số lead thật.
- Dashboard chỉ có chi phí và lượt nhấp, không có doanh thu.

Tấn Phát Digital xây dashboard marketing kết nối quảng cáo, SEO và CRM trong phạm vi [dịch vụ Dashboard & CRM](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep). Nếu bạn cần dữ liệu từ nhiều hệ thống, xem trước [kiến trúc dữ liệu cho dashboard](/bai-viet/kien-truc-du-lieu-cho-dashboard/).
