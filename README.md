# Ôn Thi Cùng Tôm

Ứng dụng web ôn thi **cuối học kì I lớp 6**, bám sát đề cương của Trường THCS Tùng Thiện, năm học 2026 – 2027.

## Có gì trong app

| Môn | Trắc nghiệm | Đúng / Sai | Tự luận & trả lời ngắn |
|---|---|---|---|
| Ngữ văn | 20 | – | 2 (dàn ý + bài mẫu) |
| Khoa học tự nhiên | 30 | 29 ý | 6 tự luận + 15 ý trả lời ngắn |
| Lịch sử | 20 | 20 ý | 4 |
| Địa lí | 20 | 32 ý | 4 |
| Giáo dục công dân | 15 | 10 | 5 |
| Công nghệ | 18 | 24 ý | 3 |
| Tin học | 30 | 10 | – |

Tổng cộng **278 câu trắc nghiệm / đúng sai** và **39 phần tự luận, trả lời ngắn**.

- Giữ **nguyên văn câu chữ** và **nguyên số thứ tự** từng câu trong đề cương, để đối chiếu được với bản giấy.
- Mỗi câu đều có đáp án kèm lời giải thích vì sao đúng, vì sao sai.
- Phần tự luận trình bày dạng **thẻ lật**: mặt trước là câu hỏi và từ khoá gợi ý, lật ra là dàn ý đầy đủ, kèm bảng so sánh, **9 sơ đồ minh hoạ** và khung "mẹo nhớ nhanh".
- Nút **🔈 Nghe** đọc to câu hỏi và lời giải bằng giọng tiếng Việt.
- Ba trò chơi ôn tập: **Rung Chuông Vàng**, **Ghép Đôi Trí Nhớ**, **Đúng Hay Sai Chớp Nhoáng**.
- Tự ghi nhớ câu đã làm đúng / sai, có nền sáng và nền tối, dùng tốt trên điện thoại.

## Nguồn đáp án

- **Tin học**: đề cương đã in sẵn bảng đáp án và hướng dẫn giải của giáo viên — app giữ nguyên.
- **Các môn còn lại**: đề cương không in đáp án, nên đáp án và lời giải được soạn theo **SGK bộ Kết nối tri thức với cuộc sống** lớp 6.
- **Giáo dục công dân** và **Ngữ văn**: đề cương chỉ nêu nội dung ôn tập, không có câu trắc nghiệm. Các câu trắc nghiệm ở hai môn này là **soạn thêm theo SGK để luyện tập**, được đánh số riêng ("Luyện 1, 2…") và có ghi chú rõ ngay trong app. Riêng phần tự luận vẫn giữ nguyên số câu của đề cương.

## Cách dùng

**Cách 1 — mở bằng link:** truy cập trang GitHub Pages của kho này.

**Cách 2 — một file duy nhất, chạy cả khi không có mạng:** tải [`on-thi-cung-tom.html`](on-thi-cung-tom.html) rồi mở bằng trình duyệt. Toàn bộ nội dung và hình ảnh đã nằm trong file đó, có thể gửi qua Zalo, email hoặc chép vào USB.

## Cấu trúc mã nguồn

```
src/page.html          NGUỒN: giao diện và toàn bộ CSS
app.js                 điều hướng, chấm bài, âm thanh, ba trò chơi
diagrams.js            9 sơ đồ minh hoạ dạng SVG
data/*.js              nội dung từng môn (câu hỏi, đáp án, lời giải)
assets/                hình trích từ đề cương
bundle.py              lệnh dựng bản phát hành

index.html             ← SINH RA TỰ ĐỘNG, đừng sửa tay
on-thi-cung-tom.html   ← SINH RA TỰ ĐỘNG, đừng sửa tay
```

Muốn sửa một câu hỏi thì mở file môn tương ứng trong `data/`, không cần động tới phần còn lại.

### Sửa xong phải dựng lại

```
python bundle.py
```

`src/page.html` chỉ là **phần thân trang**, không có `doctype`, `<html>`, `<head>`, `<body>` — để dán thẳng lên Claude Artifact, vì Artifact tự bọc khung. GitHub Pages thì phục vụ file thô, nên `bundle.py` phải tự thêm khung đó vào. Thiếu thẻ `viewport` là điện thoại dựng trang ở bề ngang 980px rồi thu nhỏ cả trang lại, chữ bé tí.

Lệnh trên sinh ra hai file và tự kiểm tra lại cả hai trước khi báo OK. Sau đó `git push`, trang tự cập nhật sau khoảng 20 giây.
