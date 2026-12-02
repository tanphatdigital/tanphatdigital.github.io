---
title: "Quản lý bot AI: robots.txt, Google-Extended và cài đặt AI trong Search Console"
description: "Các bot AI phổ biến, cách cho phép hoặc chặn từng loại bằng robots.txt, sự khác nhau giữa bot huấn luyện và bot tìm kiếm, và cài đặt tính năng AI tạo sinh trong Search Console."
pubDate: 2026-12-11
category: geo
tags: ["Bot AI", "robots.txt", "GEO"]
service: geo
cover: { id: 2004161, slug: "codes-on-tilt-shift-lens-2004161", alt: "Mã nguồn trên màn hình" }
faq:
  - q: "Chặn GPTBot có làm website biến mất khỏi ChatGPT không?"
    a: "Theo tài liệu của OpenAI, GPTBot dùng cho huấn luyện mô hình, còn OAI-SearchBot dùng cho tính năng tìm kiếm của ChatGPT. Chặn GPTBot nhưng cho phép OAI-SearchBot thì website vẫn có thể xuất hiện trong kết quả tìm kiếm của ChatGPT."
  - q: "Chặn Google-Extended có ảnh hưởng thứ hạng Google không?"
    a: "Theo Google, Google-Extended không ảnh hưởng đến việc website được đưa vào Google Search hay thứ hạng trong Search."
---

Ngoài Googlebot và Bingbot quen thuộc, website ngày nay được ghé thăm bởi hàng loạt bot của các công ty AI. Có bot thu thập dữ liệu để huấn luyện mô hình, có bot tìm kiếm thông tin để trả lời người dùng theo thời gian thực. Cấu hình sai có thể khiến bạn **vô tình biến mất khỏi câu trả lời của AI**, hoặc ngược lại, để nội dung bị dùng theo cách bạn không muốn.

## Hai loại bot cần phân biệt

| Loại | Mục đích | Chặn thì sao |
|---|---|---|
| Bot huấn luyện | Thu thập dữ liệu để huấn luyện mô hình | Nội dung không được dùng cho huấn luyện về sau, thường không ảnh hưởng việc xuất hiện trong tìm kiếm |
| Bot tìm kiếm / truy xuất | Tìm nội dung để trả lời người dùng, kèm liên kết | Website khó được trích dẫn trong câu trả lời của nền tảng đó |
| Bot theo yêu cầu người dùng | Truy cập trang khi người dùng yêu cầu cụ thể | Trợ lý không đọc được trang khi người dùng dán link |

## Các bot phổ biến

Danh sách dưới đây dựa trên tài liệu công bố của từng hãng. Tên bot và cách dùng có thể thay đổi, hãy kiểm tra lại tài liệu chính thức trước khi cấu hình.

| Hãng | Bot | Vai trò chính |
|---|---|---|
| Google | Googlebot | Thu thập cho Google Search, gồm cả AI Overviews và AI Mode |
| Google | Google-Extended | Token kiểm soát việc dùng nội dung cho các mô hình Gemini ngoài Search; không ảnh hưởng Search |
| OpenAI | OAI-SearchBot | Tìm kiếm trong ChatGPT |
| OpenAI | GPTBot | Huấn luyện mô hình |
| OpenAI | ChatGPT-User | Truy cập khi người dùng yêu cầu |
| Anthropic | Claude-SearchBot, ClaudeBot, Claude-User | Tìm kiếm, huấn luyện, theo yêu cầu người dùng |
| Perplexity | PerplexityBot, Perplexity-User | Tìm kiếm, theo yêu cầu người dùng |
| Microsoft | Bingbot | Bing và các trải nghiệm Copilot dựa trên Bing |

## Cấu hình robots.txt theo mục tiêu

### Mục tiêu phổ biến: muốn được AI trích dẫn, không muốn nội dung dùng để huấn luyện

```text
# Cho phép tìm kiếm
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

# Không cho dùng để huấn luyện
User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Google-Extended
Disallow: /

Sitemap: https://example.com/sitemap.xml
```

### Doanh nghiệp bán dịch vụ, sản phẩm muốn hiển thị tối đa

Cho phép tất cả (không cần khai báo riêng từng bot). Với đa số doanh nghiệp, việc nội dung marketing được AI biết đến nhiều hơn là có lợi.

### Lưu ý

- robots.txt là **chỉ dẫn**, bot tuân thủ hay không phụ thuộc nhà vận hành bot. Muốn chặn chắc chắn cần chặn ở tầng máy chủ hoặc tường lửa.
- Không chặn nhầm CSS, JavaScript cần để hiển thị trang.
- Một số dịch vụ CDN, tường lửa có chế độ chặn bot AI mặc định. Hãy kiểm tra cấu hình nếu không thấy website xuất hiện ở các nền tảng AI.

## Cài đặt tính năng AI trong Search Console

Từ năm 2026, Search Console có cài đặt cho phép chủ website chọn có cho trang xuất hiện và được dùng để làm căn cứ cho câu trả lời trong các tính năng AI tạo sinh của Search (AI Overviews, AI Mode, AI Overviews trong Discover) hay không. Theo Google, cài đặt đã mở cho mọi website trên toàn cầu từ cuối tháng 8/2026.

Theo thông báo của Google:

- Website chọn không tham gia sẽ **không nhận lượt hiển thị và lượt nhấp** từ các tính năng này.
- Cài đặt này **không phải tín hiệu xếp hạng** cho kết quả tìm kiếm thông thường.

Ngoài ra vẫn có các kiểm soát cũ như `nosnippet`, `max-snippet`, `data-nosnippet` để giới hạn phần nội dung được hiển thị.

## Kiểm tra bot nào đang truy cập

- Xem log máy chủ, lọc theo user-agent của các bot trên.
- Một số bot công bố dải IP chính thức. Đối chiếu IP để phân biệt bot thật với bot giả mạo user-agent.
- Dùng công cụ Kiểm tra URL trong Search Console để đảm bảo Googlebot truy cập được trang.

## Khuyến nghị cho doanh nghiệp

1. Mặc định **cho phép bot tìm kiếm** của các nền tảng lớn.
2. Quyết định về **bot huấn luyện** theo quan điểm của doanh nghiệp về việc nội dung được dùng cho huấn luyện.
3. Không chặn AI trong Search Console trừ khi có lý do kinh doanh rõ ràng.
4. Kiểm tra cấu hình CDN và tường lửa.

Cấu hình quyền truy cập cho bot AI là hạng mục kỹ thuật trong [dịch vụ GEO tổng thể](/bai-viet/dich-vu-geo-tong-the-2027/). [Tấn Phát Digital](https://tanphatdigital.com/vi/services/dich-vu-geo) rà soát robots.txt, CDN và Search Console trong buổi audit đầu tiên. Đọc thêm vì sao [llms.txt không phải điều bắt buộc](/bai-viet/llms-txt-co-can-thiet-khong/).
