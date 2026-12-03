---
title: "CRM cho trung tâm đào tạo: từ lead tư vấn đến học viên, lớp học và tái đăng ký"
description: "Thiết kế CRM cho trung tâm đào tạo, ngoại ngữ, kỹ năng: quản lý lead tư vấn, học thử, xếp lớp, điểm danh, học phí, công nợ, nhắc lịch qua Zalo, chăm sóc phụ huynh và tái đăng ký."
pubDate: 2026-12-20
category: crm-dashboard
tags: ["CRM giáo dục", "Trung tâm đào tạo", "Quản lý học viên"]
mainKeyword: "CRM cho trung tâm đào tạo"
secondaryKeywords: ["phần mềm quản lý trung tâm đào tạo", "quản lý học viên", "CRM giáo dục", "phần mềm quản lý trung tâm ngoại ngữ", "quản lý lead tuyển sinh", "quản lý học phí"]
service: crm
cover: { id: 7876739, slug: "colleagues-working-in-an-office-7876739", alt: "Nhân viên trung tâm làm việc" }
faq:
  - q: "CRM cho trung tâm đào tạo khác phần mềm quản lý trường học thế nào?"
    a: "Phần mềm quản lý trường học tập trung vào học vụ (điểm, thời khóa biểu). CRM cho trung tâm đào tạo nhấn mạnh tuyển sinh, tư vấn, chuyển đổi học viên, học phí và tái đăng ký, kèm phần học vụ cần thiết như xếp lớp, điểm danh."
  - q: "Trung tâm nhỏ một cơ sở có cần CRM không?"
    a: "Khi số lead tư vấn mỗi tháng nhiều đến mức nhân viên quên gọi lại, hoặc học phí và công nợ bắt đầu khó theo dõi bằng Excel, CRM bắt đầu mang lại giá trị rõ ràng."
  - q: "Phụ huynh có thể xem thông tin học tập của con không?"
    a: "Có thể thiết kế cổng phụ huynh hoặc gửi thông báo qua Zalo OA về điểm danh, nhận xét, lịch học, học phí, với phân quyền chỉ xem thông tin của con mình."
  - q: "Dữ liệu học viên là trẻ em cần lưu ý gì?"
    a: "Dữ liệu cá nhân của trẻ em cần được bảo vệ đặc biệt theo quy định bảo vệ dữ liệu cá nhân, bao gồm sự đồng ý của cha mẹ hoặc người giám hộ và hạn chế quyền truy cập."
---

Trung tâm đào tạo (ngoại ngữ, kỹ năng, luyện thi, năng khiếu) có một hành trình khách hàng đặc thù: phụ huynh hoặc học viên để lại thông tin, được tư vấn, học thử, đăng ký, xếp lớp, đóng học phí theo đợt, học trong vài tháng, rồi tái đăng ký khóa tiếp theo hoặc rời đi. Mỗi bước thường được quản lý bằng một công cụ khác nhau: form quảng cáo, Excel tư vấn, nhóm Zalo lớp học, sổ điểm danh, phần mềm kế toán.

Bài này mô tả cách thiết kế **CRM cho trung tâm đào tạo** bao trùm cả hành trình đó: module cần có, quy tắc nghiệp vụ, tích hợp và báo cáo quan trọng.

## Những vấn đề quen thuộc

| Vấn đề | Hậu quả |
|---|---|
| Lead quảng cáo nhiều, tư vấn viên gọi không kịp | Mất học viên tiềm năng vào trung tâm khác |
| Không theo dõi được lead đã học thử chưa, kết quả thế nào | Không biết khâu nào yếu |
| Học phí, công nợ theo dõi bằng Excel | Sót nhắc phí, đối soát mất thời gian |
| Điểm danh trên giấy hoặc nhóm Zalo | Không phát hiện sớm học viên nghỉ nhiều sắp bỏ học |
| Không có danh sách học viên sắp hết khóa | Bỏ lỡ cơ hội tái đăng ký |
| Không biết kênh quảng cáo nào ra học viên thật | Ngân sách lãng phí |

## Hành trình học viên trong CRM

```text
Lead → Đã liên hệ → Đặt lịch kiểm tra / học thử → Đã học thử → Đăng ký → Đang học → Sắp hết khóa → Tái đăng ký
                                                                              └─→ Bảo lưu / Nghỉ
```

Mỗi bước là một trạng thái rõ ràng, có người phụ trách và công việc tiếp theo.

## Module 1: Tuyển sinh và tư vấn

### Thu lead tự động

- Form landing page, form quảng cáo Facebook, Google, TikTok, Zalo OA, hotline, sự kiện.
- Mỗi lead kèm nguồn, chiến dịch, khóa học quan tâm, độ tuổi (nếu là học viên nhỏ).
- Chống trùng theo số điện thoại phụ huynh.

Xem [tích hợp CRM với website và Zalo OA](/bai-viet/tich-hop-crm-zalo-oa-website-tong-dai/).

### Phân bổ và theo dõi tư vấn

- Chia lead cho tư vấn viên theo cơ sở, khóa học, xoay vòng.
- Lead chưa liên hệ sau X phút: nhắc, sau Y giờ: chuyển người khác.
- Ghi nhận mỗi lần gọi: kết quả, hẹn gọi lại.
- Kịch bản tư vấn và câu hỏi chuẩn hiển thị trong hồ sơ lead.

### Kiểm tra đầu vào, học thử

- Đặt lịch kiểm tra trình độ hoặc buổi học thử, gửi nhắc lịch qua Zalo ZNS, SMS.
- Ghi kết quả kiểm tra, trình độ đề xuất.
- Giáo viên ghi nhận xét sau buổi học thử, tư vấn viên dùng để chốt.

## Module 2: Khóa học, lớp học và xếp lớp

### Danh mục

```text
Chương trình (ví dụ Tiếng Anh thiếu nhi)
 └─ Khóa học (cấp độ, số buổi, học phí niêm yết)
     └─ Lớp (mã lớp, cơ sở, phòng, giáo viên, lịch học, sĩ số tối đa, ngày khai giảng)
```

### Xếp lớp

- Gợi ý lớp phù hợp theo trình độ, độ tuổi, lịch rảnh, cơ sở.
- Cảnh báo lớp đầy, lớp chưa đủ sĩ số để khai giảng.
- Danh sách chờ khi lớp đầy.
- Chuyển lớp, bảo lưu có ghi nhận lý do và ngày.

## Module 3: Học phí và công nợ

Đây là phần nhiều trung tâm quản lý thủ công nhất:

- **Gói học phí:** theo khóa, theo tháng, theo số buổi.
- **Chính sách ưu đãi:** anh chị em, đăng ký sớm, học viên cũ, đóng trọn khóa. Tính tự động, giới hạn quyền giảm giá ngoài chính sách.
- **Kế hoạch thu theo đợt**, nhắc trước hạn qua Zalo, email.
- **Phiếu thu, biên nhận**, thu qua chuyển khoản có đối soát.
- **Công nợ:** danh sách học viên quá hạn đóng phí, theo cơ sở.
- **Hoàn phí, bảo lưu:** quy trình phê duyệt, ghi nhận.
- **Kết nối kế toán và hóa đơn điện tử** khi cần.

## Module 4: Điểm danh và học tập

- **Giáo viên điểm danh** trên điện thoại ngay trong buổi học.
- **Nhận xét buổi học**, bài tập, điểm kiểm tra định kỳ.
- **Thông báo phụ huynh** khi học viên vắng mặt, kèm nhận xét định kỳ.
- **Cảnh báo sớm:** học viên vắng nhiều buổi liên tiếp, điểm giảm. Đây là tín hiệu sớm của nguy cơ bỏ học, cần tư vấn viên hoặc giáo viên chủ nhiệm liên hệ.
- **Bù buổi**: đăng ký học bù ở lớp cùng trình độ.

## Module 5: Chăm sóc và tái đăng ký

Học viên hiện tại là nguồn doanh thu rẻ nhất:

- **Danh sách sắp hết khóa** trước 3–4 tuần, giao tư vấn viên liên hệ.
- **Đề xuất khóa tiếp theo** theo lộ trình và kết quả học tập.
- **Ưu đãi học viên cũ.**
- **Khảo sát hài lòng** giữa khóa và cuối khóa.
- **Chương trình giới thiệu:** học viên giới thiệu bạn được ưu đãi, CRM ghi nhận người giới thiệu.

Tỉ lệ tái đăng ký thường là chỉ số quan trọng nhất về sức khỏe của trung tâm.

## Module 6: Cổng phụ huynh, học viên

Tùy quy mô, có thể là cổng web hoặc thông báo qua Zalo OA:

- Lịch học, lịch nghỉ, lịch thi.
- Điểm danh, nhận xét, điểm số.
- Học phí cần đóng, lịch sử thanh toán.
- Tài liệu học tập.

Giảm đáng kể số cuộc gọi hỏi lịch học và học phí đến văn phòng.

## Module 7: Giáo viên và nhân sự

- Lịch dạy, số giờ dạy theo tháng để tính lương.
- Đánh giá giáo viên từ khảo sát học viên, tỉ lệ tái đăng ký theo lớp.
- Hoa hồng tư vấn viên theo học viên đăng ký và đóng phí.

## Báo cáo quan trọng

| Báo cáo | Câu hỏi trả lời |
|---|---|
| Phễu tuyển sinh theo nguồn | Kênh nào ra học viên với chi phí tốt nhất? |
| Tỉ lệ chuyển đổi theo tư vấn viên | Ai cần hỗ trợ, cách làm nào hiệu quả? |
| Tỉ lệ học thử → đăng ký | Buổi học thử có thuyết phục không? |
| Sĩ số theo lớp, cơ sở | Lớp nào cần tuyển thêm, lớp nào nên gộp? |
| Doanh thu, công nợ theo cơ sở | Dòng tiền thế nào? |
| Tỉ lệ tái đăng ký theo khóa, giáo viên | Chất lượng đào tạo thế nào? |
| Học viên có nguy cơ nghỉ | Ai cần được liên hệ tuần này? |

Các báo cáo này có thể gom trên một [dashboard điều hành](/bai-viet/dashboard-dieu-hanh-cho-giam-doc/) cho chủ trung tâm, với chi phí quảng cáo từ [dashboard marketing](/bai-viet/dashboard-marketing-hop-nhat/).

## Ví dụ: một tuần vận hành với CRM

- **Thứ Hai:** quản lý xem báo cáo tuần trước: 180 lead, 62 học thử, 28 đăng ký. Tỉ lệ học thử → đăng ký của cơ sở B thấp hơn hẳn, lên lịch dự giờ buổi học thử ở đó.
- **Thứ Ba:** hệ thống nhắc 15 học viên sắp hết khóa trong 3 tuần tới. Tư vấn viên gọi, đặt lịch gặp phụ huynh trao đổi kết quả học tập.
- **Thứ Tư:** 9 phụ huynh nhận tin nhắc học phí đợt 2 qua Zalo, 6 người chuyển khoản trong ngày, hệ thống đối soát.
- **Thứ Năm:** cảnh báo 4 học viên vắng 3 buổi liên tiếp. Giáo viên chủ nhiệm gọi hỏi thăm, 2 học viên được xếp học bù.
- **Thứ Sáu:** lớp mới đủ sĩ số, hệ thống gửi thông báo khai giảng cho học viên trong danh sách chờ.

## Quy tắc nghiệp vụ cần chốt trước khi làm

- **Một học viên, một phụ huynh hay nhiều?** Nhiều anh chị em cùng học dưới một phụ huynh là chuyện phổ biến, cần mô hình dữ liệu phụ huynh – học viên rõ ràng.
- **Học phí tính theo khóa hay theo buổi?** Ảnh hưởng đến cách xử lý nghỉ học, học bù, bảo lưu.
- **Chính sách bảo lưu, hoàn phí:** thời hạn, điều kiện, ai duyệt.
- **Quy tắc sở hữu lead** giữa tư vấn viên, giữa các cơ sở khi phụ huynh liên hệ nhiều nơi.
- **Hoa hồng tư vấn** tính khi đăng ký hay khi đóng đủ phí, xử lý thế nào khi học viên nghỉ giữa chừng.
- **Học viên vắng bao nhiêu buổi** thì được xem là có nguy cơ nghỉ.

Chốt các quy tắc này bằng văn bản giúp dự án không phải lập trình lại nhiều lần.

## Chỉ số nên theo dõi hằng tháng

| Chỉ số | Ý nghĩa |
|---|---|
| Chi phí trên mỗi học viên mới theo kênh | Hiệu quả marketing thật |
| Thời gian phản hồi lead trung bình | Tốc độ tư vấn |
| Tỉ lệ học thử → đăng ký | Chất lượng buổi học thử và tư vấn |
| Sĩ số trung bình mỗi lớp | Hiệu quả sử dụng giáo viên, phòng học |
| Tỉ lệ chuyên cần | Mức độ gắn kết học viên |
| Tỉ lệ tái đăng ký | Chất lượng đào tạo và chăm sóc |
| Công nợ quá hạn | Sức khỏe dòng tiền |

## Bảo mật dữ liệu học viên

Trung tâm đào tạo thường lưu dữ liệu của trẻ em. Theo Luật Bảo vệ dữ liệu cá nhân (hiệu lực từ 01/01/2026), dữ liệu trẻ em cần được bảo vệ đặc biệt:

- Có sự đồng ý phù hợp của cha mẹ hoặc người giám hộ.
- Giáo viên chỉ xem học viên lớp mình phụ trách.
- Hạn chế xuất dữ liệu, ghi nhật ký truy cập.
- Không dùng ảnh học viên cho quảng cáo khi chưa có sự đồng ý.

Xem [bảo mật dữ liệu khách hàng trong CRM](/bai-viet/bao-mat-du-lieu-khach-hang-trong-crm/).

## Triển khai theo giai đoạn

| Giai đoạn | Nội dung |
|---|---|
| 1 | Tuyển sinh: lead tự động, tư vấn, học thử, báo cáo phễu |
| 2 | Lớp học, xếp lớp, học phí, công nợ, nhắc phí |
| 3 | Điểm danh, nhận xét, thông báo phụ huynh |
| 4 | Tái đăng ký, cổng phụ huynh, dashboard điều hành |

Nhiều trung tâm bắt đầu với giai đoạn 1 vì tác động nhanh nhất đến doanh thu. Dữ liệu học viên cũ từ Excel được chuyển vào ở giai đoạn 2, xem [chuyển dữ liệu khách hàng từ Excel sang CRM](/bai-viet/chuyen-du-lieu-khach-hang-tu-excel-sang-crm/).

## CRM có sẵn hay may đo?

- **Phần mềm quản lý trung tâm có sẵn** phù hợp khi quy trình chuẩn, ít cơ sở, chấp nhận làm theo cách của phần mềm.
- **CRM may đo** phù hợp khi có chính sách học phí phức tạp, nhiều cơ sở, chương trình đặc thù, cần tích hợp sâu với website, quảng cáo, kế toán, hoặc muốn sở hữu dữ liệu và mã nguồn.

Xem phân tích chi tiết tại [CRM may đo hay CRM có sẵn](/bai-viet/crm-may-do-hay-crm-co-san/).

## Tóm tắt những điểm chính

1. Bắt đầu với module tuyển sinh vì tác động nhanh nhất đến doanh thu.
2. Học phí theo đợt và nhắc phí tự động giảm mạnh công đối soát.
3. Điểm danh trên điện thoại giúp phát hiện sớm học viên có nguy cơ nghỉ.
4. Tỉ lệ tái đăng ký là chỉ số sức khỏe quan trọng nhất của trung tâm.
5. Dữ liệu học viên nhỏ tuổi cần sự đồng ý của phụ huynh và phân quyền chặt.

## Làm cùng Tấn Phát Digital

[Tấn Phát Digital xây CRM may đo](https://tanphatdigital.com/vi/services/thiet-ke-dashboard-crm-doanh-nghiep) theo đúng quy trình tuyển sinh, học vụ và học phí của từng trung tâm, triển khai theo giai đoạn để đưa vào dùng sớm. Chúng tôi cũng làm [landing page tuyển sinh](/bai-viet/thiet-ke-landing-page-chuyen-doi-cao/) gửi lead thẳng vào CRM kèm nguồn chiến dịch. Xem tổng quan [dịch vụ thiết kế CRM doanh nghiệp](/bai-viet/dich-vu-thiet-ke-crm-doanh-nghiep/).
