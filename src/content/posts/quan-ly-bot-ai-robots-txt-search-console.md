---
title: "Quản lý bot AI: robots.txt, Google-Extended và cài đặt AI trong Search Console"
description: "Các bot AI phổ biến, phân biệt bot huấn luyện và bot tìm kiếm, cấu hình robots.txt theo mục tiêu, cài đặt tính năng AI tạo sinh trong Search Console, kiểm tra log và lỗi CDN chặn nhầm bot."
pubDate: 2026-12-11
category: geo
tags: ["Bot AI", "robots.txt", "GEO"]
mainKeyword: "chặn bot AI robots.txt"
secondaryKeywords: ["GPTBot", "OAI-SearchBot", "Google-Extended", "ClaudeBot", "PerplexityBot", "robots.txt cho AI", "chặn AI thu thập dữ liệu website"]
service: geo
cover: { id: 2004161, slug: "codes-on-tilt-shift-lens-2004161", alt: "Mã nguồn trên màn hình" }
faq:
  - q: "Chặn GPTBot có làm website biến mất khỏi ChatGPT không?"
    a: "Theo tài liệu của OpenAI, GPTBot dùng cho huấn luyện mô hình, còn OAI-SearchBot dùng cho tính năng tìm kiếm của ChatGPT. Chặn GPTBot nhưng cho phép OAI-SearchBot thì website vẫn có thể xuất hiện trong kết quả tìm kiếm của ChatGPT."
  - q: "Chặn Google-Extended có ảnh hưởng thứ hạng Google không?"
    a: "Theo Google, Google-Extended không ảnh hưởng đến việc website được đưa vào Google Search hay thứ hạng trong Search."
  - q: "Muốn không xuất hiện trong AI Overviews thì chặn bot nào?"
    a: "AI Overviews dùng dữ liệu từ Googlebot. Thay vì chặn Googlebot (làm mất luôn kết quả tìm kiếm thường), hãy dùng cài đặt tính năng AI tạo sinh trong Search Console hoặc các thẻ kiểm soát đoạn trích."
  - q: "Bot AI có tốn băng thông máy chủ không?"
    a: "Có thể, đặc biệt với website lớn. Theo dõi log máy chủ để biết bot nào truy cập nhiều. Với bot tuân thủ, có thể giới hạn bằng robots.txt; với bot không tuân thủ, cần chặn ở tầng máy chủ hoặc tường lửa."
---

Ngoài Googlebot và Bingbot quen thuộc, website ngày nay được ghé thăm bởi hàng loạt bot của các công ty AI. Có bot thu thập dữ liệu để huấn luyện mô hình, có bot tìm kiếm thông tin để trả lời người dùng theo thời gian thực, có bot truy cập khi người dùng dán link vào trợ lý AI. Cấu hình sai có thể khiến doanh nghiệp **vô tình biến mất khỏi câu trả lời của AI**, hoặc ngược lại, để nội dung bị dùng theo cách không mong muốn.

Bài này giải thích các loại bot AI, cách cấu hình robots.txt theo từng mục tiêu, cài đặt tính năng AI trong Search Console, và cách kiểm tra cấu hình thực tế.

## Ba loại bot cần phân biệt

| Loại | Mục đích | Nếu chặn |
|---|---|---|
| Bot huấn luyện | Thu thập dữ liệu để huấn luyện mô hình | Nội dung không được dùng cho các lần huấn luyện sau; thường không ảnh hưởng việc xuất hiện trong tìm kiếm |
| Bot tìm kiếm, truy xuất | Tìm nội dung để trả lời người dùng, kèm liên kết | Website khó được trích dẫn trong câu trả lời của nền tảng đó |
| Bot theo yêu cầu người dùng | Truy cập trang khi người dùng yêu cầu cụ thể (dán link, bảo AI đọc trang) | Trợ lý không đọc được trang khi người dùng yêu cầu |

Phân biệt ba loại này là chìa khóa. Nhiều doanh nghiệp chặn "tất cả bot AI" vì lo ngại nội dung bị dùng để huấn luyện, và vô tình chặn luôn bot tìm kiếm, mất cơ hội được giới thiệu cho khách hàng.

## Các bot phổ biến

Danh sách dựa trên tài liệu công bố của từng hãng. Tên bot và cách dùng có thể thay đổi; hãy kiểm tra lại tài liệu chính thức trước khi cấu hình.

| Hãng | Bot | Vai trò chính |
|---|---|---|
| Google | Googlebot | Thu thập cho Google Search, gồm cả AI Overviews và AI Mode |
| Google | Google-Extended | Token kiểm soát việc dùng nội dung cho các mô hình Gemini ngoài Search; không ảnh hưởng Search |
| OpenAI | OAI-SearchBot | Tìm kiếm trong ChatGPT |
| OpenAI | GPTBot | Huấn luyện mô hình |
| OpenAI | ChatGPT-User | Truy cập khi người dùng yêu cầu |
| Anthropic | Claude-SearchBot | Tìm kiếm |
| Anthropic | ClaudeBot | Huấn luyện |
| Anthropic | Claude-User | Truy cập khi người dùng yêu cầu |
| Perplexity | PerplexityBot | Tìm kiếm, lập chỉ mục |
| Perplexity | Perplexity-User | Truy cập khi người dùng yêu cầu |
| Microsoft | Bingbot | Bing và các trải nghiệm Copilot dựa trên Bing |

Lưu ý quan trọng về Google: **Google-Extended không phải là một bot riêng** truy cập website. Nó là một token trong robots.txt để kiểm soát việc dùng nội dung mà Googlebot thu thập cho các mục đích AI ngoài Search. Chặn Google-Extended không ảnh hưởng đến Google Search.

## Cấu hình robots.txt theo mục tiêu

### Mục tiêu 1: Hiển thị tối đa (phổ biến với doanh nghiệp bán dịch vụ, sản phẩm)

Cho phép tất cả. Không cần khai báo riêng từng bot:

```text
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml
```

Với đa số doanh nghiệp, việc nội dung marketing, thông tin dịch vụ được AI biết đến nhiều hơn là có lợi.

### Mục tiêu 2: Được AI trích dẫn, không muốn nội dung dùng để huấn luyện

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

### Mục tiêu 3: Bảo vệ một khu vực cụ thể

Ví dụ tài liệu nội bộ, nội dung trả phí:

```text
User-agent: *
Disallow: /tai-lieu-noi-bo/
```

Lưu ý: robots.txt **không phải cơ chế bảo mật**. Nội dung thật sự cần bảo vệ phải nằm sau đăng nhập.

## Những lưu ý khi cấu hình

- **robots.txt là chỉ dẫn,** bot tuân thủ hay không phụ thuộc nhà vận hành bot. Các hãng lớn công bố tuân thủ, nhưng muốn chặn chắc chắn cần chặn ở tầng máy chủ hoặc tường lửa.
- **Quy tắc cụ thể cho từng bot ghi đè quy tắc chung** `User-agent: *`. Nếu khai báo riêng một bot, bot đó chỉ đọc nhóm quy tắc của nó.
- **Không chặn nhầm CSS, JavaScript** cần để hiển thị trang.
- **Kiểm tra sau khi sửa:** dùng công cụ kiểm tra robots.txt trong Search Console để chắc Googlebot vẫn truy cập được.

## Lỗi phổ biến: CDN và tường lửa chặn bot AI

Một số dịch vụ CDN và tường lửa có tùy chọn chặn bot AI, đôi khi được bật mặc định hoặc bật nhầm trong lúc chống spam. Kết quả: robots.txt cho phép, nhưng bot vẫn bị chặn ở tầng mạng và website không bao giờ xuất hiện ở các nền tảng AI.

**Cách kiểm tra:**

- Xem cấu hình "bot management", "AI crawlers", "AI scrapers" trong bảng điều khiển CDN.
- Xem log máy chủ: có lượt truy cập từ các bot tìm kiếm AI không, mã phản hồi là gì (403, 429 là dấu hiệu bị chặn).

Đây là một trong những lỗi chúng tôi tìm thấy khi audit GEO cho khách hàng.

## Cài đặt tính năng AI trong Search Console

Từ năm 2026, Search Console có cài đặt cho phép chủ website chọn có cho trang xuất hiện và được dùng làm căn cứ cho câu trả lời trong các tính năng AI tạo sinh của Search (AI Overviews, AI Mode, AI Overviews trong Discover) hay không. Theo thông báo của Google, cài đặt đã mở cho mọi website trên toàn cầu từ cuối tháng 8/2026.

Theo Google:

- Website chọn không tham gia sẽ **không nhận lượt hiển thị và lượt nhấp** từ các tính năng này.
- Cài đặt này **không phải tín hiệu xếp hạng** cho kết quả tìm kiếm thông thường.
- Cài đặt được xây dựa trên các kiểm soát đã có như kiểm soát đoạn trích và Google-Extended.

### Các kiểm soát cũ vẫn dùng được

| Kiểm soát | Tác dụng |
|---|---|
| `nosnippet` | Không hiển thị đoạn trích cho trang |
| `max-snippet:[số]` | Giới hạn độ dài đoạn trích |
| `data-nosnippet` | Không dùng một phần nội dung cụ thể làm đoạn trích |
| `noindex` | Không đưa trang vào chỉ mục |

Lưu ý: giới hạn đoạn trích cũng ảnh hưởng đến cách trang hiển thị trong kết quả thường. Hướng dẫn của Google nói trang cần đủ điều kiện hiển thị đoạn trích để được dùng trong tính năng AI.

## Kiểm tra bot nào đang truy cập

- **Log máy chủ:** lọc theo user-agent của các bot trên, đếm số lượt, xem mã phản hồi.
- **Xác minh IP:** một số hãng công bố dải IP chính thức của bot. Đối chiếu IP để phân biệt bot thật với bot giả mạo user-agent.
- **Search Console:** báo cáo Thống kê thu thập dữ liệu cho Googlebot; công cụ Kiểm tra URL để đảm bảo Googlebot truy cập được trang.
- **Bing Webmaster Tools:** tương tự cho Bingbot.

## Bot giả mạo

Không phải mọi request mang user-agent "GPTBot" đều đến từ OpenAI. Bot scraper thường giả mạo user-agent của bot nổi tiếng. Nếu thấy lưu lượng bất thường:

- Xác minh IP theo danh sách chính thức.
- Giới hạn tần suất truy cập ở tầng máy chủ.
- Chặn IP, dải IP lạm dụng.

## Quy trình rà soát cấu hình bot AI trong 30 phút

Doanh nghiệp có thể tự rà soát nhanh theo các bước sau:

1. **Mở `tenmien.com/robots.txt`** trên trình duyệt. Đọc kỹ từng nhóm `User-agent`. Có nhóm nào `Disallow: /` cho bot tìm kiếm mà bạn muốn xuất hiện không?
2. **Kiểm tra nền tảng website.** Một số theme, plugin bảo mật hoặc nền tảng website tự thêm quy tắc chặn bot AI. Xem cài đặt của plugin SEO và plugin bảo mật.
3. **Kiểm tra CDN, tường lửa.** Đăng nhập bảng điều khiển, tìm các mục liên quan đến bot, AI crawler, scraper. Ghi lại trạng thái.
4. **Xem log máy chủ 7 ngày gần nhất.** Lọc theo tên các bot ở bảng trên. Bot tìm kiếm có truy cập không, nhận mã 200 hay 403?
5. **Mở Search Console.** Kiểm tra cài đặt tính năng AI tạo sinh, dùng công cụ Kiểm tra URL cho trang chủ và 2–3 trang dịch vụ quan trọng.
6. **Thử hỏi trợ lý AI** về một trang cụ thể trên website (dán link). Nếu trợ lý báo không truy cập được, bot theo yêu cầu người dùng có thể đang bị chặn.
7. **Ghi lại kết quả** và quyết định điều chỉnh.

Nếu website do đơn vị khác quản trị, gửi danh sách này cho họ và yêu cầu báo cáo kết quả.

## Bot AI và hiệu năng máy chủ

Với website nhỏ, lưu lượng từ bot AI thường không đáng kể. Với website lớn (hàng chục nghìn trang, nhiều sản phẩm), một số bot có thể truy cập với tần suất cao, ảnh hưởng tốc độ và chi phí máy chủ.

Các cách xử lý theo thứ tự ưu tiên:

- **Đảm bảo cache tốt** để mỗi lượt truy cập của bot tốn ít tài nguyên.
- **Chặn bot thu thập các khu vực không có giá trị:** trang lọc, tìm kiếm nội bộ, trang tài khoản.
- **Giới hạn tần suất** ở tầng máy chủ với bot gây tải bất thường.
- **Chặn hẳn** bot không tuân thủ hoặc giả mạo, sau khi xác minh IP.

Không nên vì lo tải máy chủ mà chặn toàn bộ bot tìm kiếm AI, vì đó là kênh tiếp cận khách hàng ngày càng quan trọng.

## Khuyến nghị cho doanh nghiệp

1. **Mặc định cho phép bot tìm kiếm** của các nền tảng lớn.
2. **Quyết định về bot huấn luyện** theo quan điểm của doanh nghiệp về việc nội dung được dùng cho huấn luyện. Không có lựa chọn đúng cho mọi trường hợp.
3. **Không chặn AI trong Search Console** trừ khi có lý do kinh doanh rõ ràng.
4. **Kiểm tra cấu hình CDN và tường lửa.**
5. **Ghi lại cấu hình** và lý do, rà soát mỗi 6 tháng vì danh sách bot thay đổi.

## Quyết định theo loại website

| Loại website | Bot tìm kiếm | Bot huấn luyện | Cài đặt AI Search Console |
|---|---|---|---|
| Doanh nghiệp dịch vụ, B2B | Cho phép | Tùy quan điểm | Cho phép |
| Thương mại điện tử | Cho phép | Tùy quan điểm | Cho phép |
| Doanh nghiệp địa phương | Cho phép | Tùy quan điểm | Cho phép |
| Nhà xuất bản, báo chí | Cân nhắc kỹ | Thường chặn | Phân tích dữ liệu trước khi quyết định |
| Nội dung trả phí | Cho phép phần công khai | Chặn | Cân nhắc |

## Tóm tắt những điểm chính

1. Phân biệt bot tìm kiếm AI và bot thu thập để huấn luyện trước khi quyết định chặn hay cho phép.
2. robots.txt là cách kiểm soát thu thập; llms.txt không chặn được gì.
3. Kiểm tra tường lửa, CDN không chặn nhầm bot bạn muốn cho phép.
4. Cài đặt trong Search Console liên quan đến tính năng AI có ảnh hưởng đến cách nội dung xuất hiện; đọc kỹ tác động trước khi bật.
5. Ghi lại chính sách bot thành tài liệu và rà soát khi các nền tảng thay đổi.

## Làm cùng Tấn Phát Digital

Cấu hình quyền truy cập cho bot AI là hạng mục kỹ thuật trong [dịch vụ GEO tổng thể](/bai-viet/dich-vu-geo-tong-the-2027/). [Tấn Phát Digital](https://tanphatdigital.com/vi/services/dich-vu-geo) rà soát robots.txt, CDN, log máy chủ và Search Console trong buổi audit đầu tiên. Đọc thêm vì sao [llms.txt không phải điều bắt buộc](/bai-viet/llms-txt-co-can-thiet-khong/), hoặc tự đánh giá với [checklist GEO 2027](/bai-viet/checklist-geo-2027/).
