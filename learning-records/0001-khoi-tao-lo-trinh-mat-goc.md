# 0001: Khởi tạo lộ trình HTML toàn khóa Cơ – Nhiệt cho sinh viên mất gốc

- **Date:** 2026-12-10
- **Status:** Active

## Context
Kho tài liệu `/docs` chứa đề cương 11 chương, bộ slide bài giảng của TS. Nguyễn Thu Hường và 61 bài tập bắt buộc. Sinh viên mất gốc thường choáng ngợp khi đọc trực tiếp slide tóm tắt hoặc nhìn đáp số rút gọn bằng chữ trong PDF bài tập.

## Insight / Decision
Kết hợp kiến trúc không gian dạy học của skill `teach` với nguyên lý trực quan hóa của skill `visual-explainer`:
1. Xây dựng trọn bộ **11 bài giảng HTML tương tác** (`./lessons/0001-...` đến `0011-...`), cổng điều hướng tổng (`./index.html`) và sổ tay công thức in ấn (`./reference/bang-cong-thuc-toan-khoa.html`).
2. Mỗi bài giảng tích hợp: Trực giác 10 giây đầu trang + Hộp "Vá Gốc Toán" + Sơ đồ SVG cơ chế + Mô phỏng tương tác kéo-thả trực tiếp (Live Simulator) + Lời giải phân rã từng bước cho 100% bài tập trong đề cương + Quiz trắc nghiệm rèn trí nhớ dài hạn.
