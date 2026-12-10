/* ==========================================================================
   VLDC Learning HUS — Shared Interactive Course Engine (`course.js`)
   Handles: Course Sidebar, Theme Toggle, Progress, KaTeX, Linked SVG Refs,
            Guided Problem Toggles/Filters, Dual-Mode Embedded Video Player
            (YouTube Embed + Local `docs/videos/*.mkv`), and Quizzes.
   ========================================================================== */

(function () {
  const CHAPTERS = [
    { id: 'ch01', num: '01', title: 'Mở đầu & Thứ nguyên SI', file: '0001-chuong-01-mo-dau-va-thu-nguyen.html', part: 'Phần I · Cơ Học' },
    { id: 'ch02', num: '02', title: 'Động học chất điểm', file: '0002-chuong-02-dong-hoc-chat-diem.html', part: 'Phần I · Cơ Học' },
    { id: 'ch03', num: '03', title: 'Động lực học chất điểm', file: '0003-chuong-03-dong-luc-hoc-chat-diem.html', part: 'Phần I · Cơ Học' },
    { id: 'ch04', num: '04', title: 'Công và Năng lượng', file: '0004-chuong-04-cong-va-nang-luong.html', part: 'Phần I · Cơ Học' },
    { id: 'ch05', num: '05', title: 'Chuyển động của vật rắn', file: '0005-chuong-05-chuyen-dong-cua-vat-ran.html', part: 'Phần I · Cơ Học' },
    { id: 'ch06', num: '06', title: 'Trường hấp dẫn & Kepler', file: '0006-chuong-06-truong-hap-dan.html', part: 'Phần I · Cơ Học' },
    { id: 'ch07', num: '07', title: 'Thuyết tương đối hẹp', file: '0007-chuong-07-thuyet-tuong-doi-hep.html', part: 'Phần I · Cơ Học' },
    { id: 'ch08', num: '08', title: 'Nhiệt độ & Sự nở vì nhiệt', file: '0008-chuong-08-nhiet-do-va-su-no-nhiet.html', part: 'Phần II · Nhiệt Học' },
    { id: 'ch09', num: '09', title: 'Nhiệt & Nguyên lý I NĐLH', file: '0009-chuong-09-nhiet-va-nguyen-ly-1.html', part: 'Phần II · Nhiệt Học' },
    { id: 'ch10', num: '10', title: 'Thuyết động học chất khí', file: '0010-chuong-10-thuyet-dong-hoc-chat-khi.html', part: 'Phần II · Nhiệt Học' },
    { id: 'ch11', num: '11', title: 'Entropi & Nguyên lý II NĐLH', file: '0011-chuong-11-entropi-va-nguyen-ly-2.html', part: 'Phần II · Nhiệt Học' }
  ];

  const SL = '\u29f8'; // U+29F8 BIG SOLIDUS used in yt-dlp filenames on disk

  const VIDEOS = {
    v01: {
      id: 'v01', num: '01', date: '04/10/2021', durationMin: 110, kind: 'theory',
      teacher: 'TS. Trần Hải Đức', ytId: 'By6sfT7JEt0',
      file: `Vật lý đại cương I (Cơ - Nhiệt) - 4${SL}10${SL}2021 [By6sfT7JEt0].mkv`,
      title: 'Buổi 01 (04/10/2021) — Lý thuyết Động lực học chất điểm (Phần 1)',
      chapters: ['ch03'],
      sections: [
        { sec: 30, label: 'Mục 2.1: Khái niệm Lực & Nguyên lý chồng chất lực' },
        { sec: 990, label: 'Mục 2.2: Ba định luật Newton (Quán tính, F = ma, Phản lực)' },
        { sec: 1710, label: 'Mục 2.3: Trọng lực P = mg & Phản lực pháp tuyến N' },
        { sec: 3630, label: 'Lực ma sát tĩnh (F_mst ≤ μ_t·N) & Ma sát trượt' },
        { sec: 4590, label: 'Lực căng dây T & Hệ ròng rọc' },
        { sec: 5070, label: 'Mục 2.4: Động lượng p = mv & Xung lượng của lực' }
      ]
    },
    v02: {
      id: 'v02', num: '02', date: '11/10/2021', durationMin: 126, kind: 'problems',
      teacher: 'ThS. Phạm Thế An', ytId: 'M3gcicLcWGM',
      file: `Vật lý đại cương I (Cơ - Nhiệt) - 11${SL}10${SL}2021 [M3gcicLcWGM].mkv`,
      title: 'Buổi 02 (11/10/2021) — Chữa Bài tập Chương 2 & Đầu Chương 3',
      chapters: ['ch02', 'ch03'],
      sections: [
        { sec: 370, prob: '2.2', label: 'Bài 2.2* — Đồ thị v(t) dạng nửa elip & tích phân diện tích' },
        { sec: 852, prob: '2.4', label: 'Bài 2.4* — Ném thẳng đứng qua độ cao h hai lần' },
        { sec: 2052, prob: '2.5', label: 'Bài 2.5* — Khoảng cách giữa hai vật ném đồng thời' },
        { sec: 2998, prob: '2.6', label: 'Bài 2.6* — Bán kính cong R = v²/a_n tại đỉnh & chạm đất' },
        { sec: 4360, prob: '3.1', label: 'Bài 3.1* — Hệ hai vật nối dây qua ròng rọc & hợp lực F = 2T·sinα' },
        { sec: 6080, prob: '3.2', label: 'Bài 3.2* — Trượt lên/xuống dốc nghiêng tìm hệ số ma sát μ' }
      ]
    },
    v03: {
      id: 'v03', num: '03', date: '18/10/2021', durationMin: 95, kind: 'theory',
      teacher: 'TS. Trần Hải Đức', ytId: '-0ANEGvY7dQ',
      file: `Vật lý đại cương I (Cơ - Nhiệt) - 18${SL}10${SL}2021 [-0ANEGvY7dQ].mkv`,
      title: 'Buổi 03 (18/10/2021) — Lý thuyết Bảo toàn động lượng, Tên lửa & Công – Năng lượng',
      chapters: ['ch03', 'ch04'],
      sections: [
        { sec: 270, label: 'Định luật bảo toàn động lượng cho hệ kín' },
        { sec: 750, label: 'Chuyển động bằng phản lực (Phương trình tên lửa)' },
        { sec: 1470, label: 'Hệ quy chiếu phi quán tính & Lực quán tính F_qt = -ma' },
        { sec: 2190, label: 'Mục 3.1: Động năng, Thế năng hấp dẫn & Bảo toàn cơ năng' },
        { sec: 3390, label: 'Mục 3.2: Động năng và Thế năng đàn hồi (1/2·kx²)' },
        { sec: 4830, label: 'Mục 3.3: Công cơ học W = F·s·cosθ (phát động & cản)' }
      ]
    },
    v04: {
      id: 'v04', num: '04', date: '25/10/2021', durationMin: 98, kind: 'theory',
      teacher: 'TS. Trần Hải Đức', ytId: 'FsC21fykHrM',
      file: `Vật lý đại cương I (Cơ - Nhiệt) - 25${SL}10${SL}2021 [FsC21fykHrM].mkv`,
      title: 'Buổi 04 (25/10/2021) — Lý thuyết Định lý Động năng, Thế năng, Công suất & Khối tâm',
      chapters: ['ch04', 'ch05'],
      sections: [
        { sec: 270, label: 'Mục 3.4: Công và Động năng (Chứng minh định lý động năng)' },
        { sec: 990, label: 'Mục 3.5: Công của trọng lực & Độ giảm thế năng hấp dẫn' },
        { sec: 2190, label: 'Mục 3.6: Công của lực đàn hồi & Thế năng đàn hồi' },
        { sec: 2670, label: 'Mục 3.7: Công suất P = dW/dt = F·v' },
        { sec: 3390, label: 'Mục 4.1: Hệ chất điểm — Tọa độ, Vận tốc & Gia tốc Khối tâm' }
      ]
    },
    v05: {
      id: 'v05', num: '05', date: '01/11/2021', durationMin: 125, kind: 'problems',
      teacher: 'ThS. Phạm Thế An', ytId: '4prinpmafNs',
      file: `Vật lý đại cương I (Cơ - Nhiệt) - 1${SL}11${SL}2021 [4prinpmafNs].mkv`,
      title: 'Buổi 05 (01/11/2021) — Chữa Bài tập Cuối Chương 3 & Đầu Chương 4',
      chapters: ['ch03', 'ch04'],
      sections: [
        { sec: 0, prob: '3.4', label: 'Bài 3.4* — Người đứng trong thang máy (HQC quán tính & phi quán tính)' },
        { sec: 1060, prob: '3.5', label: 'Bài 3.5* — Ròng rọc/sàn treo đi lên có gia tốc' },
        { sec: 2420, prob: '3.6', label: 'Bài 3.6* — Hệ ròng rọc cố định + ròng rọc động (a₁ = 2a₂)' },
        { sec: 3420, prob: '3.8', label: 'Bài 3.8* — Vật trên nêm chuyển động (a_max = 0,165 m/s² & thời gian trượt)' },
        { sec: 5390, prob: '4.1', label: 'Bài 4.1* — Ném vật lên dốc có ma sát (Giải 2 cách: Newton & Cơ năng)' },
        { sec: 6460, prob: '4.2', label: 'Bài 4.2* — Trượt từ đỉnh dốc sang đường ngang (chứng minh μ = h/S)' }
      ]
    },
    v06: {
      id: 'v06', num: '06', date: '08/11/2021', durationMin: 100, kind: 'problems',
      teacher: 'ThS. Phạm Thế An', ytId: 'rtz2H2m5uFo',
      file: `Vật lý đại cương - 8${SL}11${SL}2021 [rtz2H2m5uFo].mkv`,
      title: 'Buổi 06 (08/11/2021) — Chữa Trọn bộ Bài tập Chương 4 (Công & Năng lượng)',
      chapters: ['ch04'],
      sections: [
        { sec: 435, prob: '4.4', label: 'Bài 4.4* — Phóng ngang khỏi vách đồi & BĐT Cauchy tìm tầm xa cực đại' },
        { sec: 1335, prob: '4.5', label: 'Bài 4.5* — Hệ hai vật vắt qua ròng rọc khi một vật chạm đất' },
        { sec: 2325, prob: '4.6', label: 'Bài 4.6* (câu a) — Vòng xiếc tròn đứng: điều kiện H ≥ 2,5R' },
        { sec: 3005, label: 'Bài 4.6* (câu b) — Tìm độ cao h\' nơi vật rời khỏi máng (N = 0)' },
        { sec: 3855, prob: '4.8', label: 'Bài 4.8* — Con lắc thử đạn (Bảo toàn động lượng + Bảo toàn cơ năng)' },
        { sec: 4695, prob: '4.9', label: 'Bài 4.9* — Người đứng trên xe trượt/mặt băng ném đá bị giật lùi' },
        { sec: 5660, label: 'Hướng dẫn làm đề Kiểm tra thử phần Cơ học' }
      ]
    },
    v07: {
      id: 'v07', num: '07', date: '15/11/2021', durationMin: 97, kind: 'theory',
      teacher: 'TS. Trần Hải Đức', ytId: 'Z6KQhLgi2Lc',
      file: `Vật lý đại cương - 15${SL}11${SL}2021 [Z6KQhLgi2Lc].mkv`,
      title: 'Buổi 07 (15/11/2021) — Lý thuyết Chuyển động quay Vật rắn & Định lý Huygens–Steiner',
      chapters: ['ch05'],
      sections: [
        { sec: 750, label: 'Mục 4.2a: Các đại lượng góc (θ, ω, β) & Liên hệ dài – góc' },
        { sec: 1710, label: 'Mục 4.2b: Thiết lập phương trình quay M = I·β & Mômen quán tính' },
        { sec: 2430, label: 'Mục 4.3: Chứng minh Định lý trục song song Huygens–Steiner (I = I₀ + md²)' },
        { sec: 4110, label: 'Mục 4.4: Mômen động lượng L = I·ω & Bảo toàn mômen động lượng' },
        { sec: 5310, label: 'Mục 4.5: Động năng vật rắn quay & lăn không trượt' }
      ]
    },
    v08: {
      id: 'v08', num: '08', date: '22/11/2021', durationMin: 166, kind: 'problems',
      teacher: 'ThS. Phạm Thế An', ytId: 'k1fpcEcgu_o',
      file: `Vật lý đại cương - 22${SL}11${SL}2021 [k1fpcEcgu_o].mkv`,
      title: 'Buổi 08 (22/11/2021) — Chữa Trọn bộ Bài tập Chương 5 (Chuyển động của Vật rắn)',
      chapters: ['ch05'],
      sections: [
        { sec: 660, prob: '5.1', label: 'Bài 5.1* — Tọa độ khối tâm tấm chữ nhật khoét rãnh tam giác' },
        { sec: 2025, prob: '5.2', label: 'Bài 5.2* — Hai người đổi chỗ trên thuyền (Bảo toàn khối tâm)' },
        { sec: 2925, prob: '5.3', label: 'Bài 5.3* (câu a) — Tích phân mômen quán tính thanh dài I = mL²/12' },
        { sec: 4605, label: 'Bài 5.3* (câu b) — Tích phân mômen quán tính trụ đặc I = mR²/2' },
        { sec: 5360, label: 'Bài 5.3* (câu c) — Tích phân mômen quán tính cầu đặc I = 2mR²/5' },
        { sec: 6465, prob: '5.4', label: 'Bài 5.4* — Đĩa tròn khoét hai lỗ đối xứng (Định lý Huygens–Steiner)' },
        { sec: 7425, prob: '5.5', label: 'Bài 5.5* — Máy Atwood có khối lượng ròng rọc (T₁ ≠ T₂)' },
        { sec: 8460, prob: '5.7', label: 'Bài 5.7* — Hai đĩa quay sập dính đồng trục & Công ma sát' },
        { sec: 9235, prob: '5.8', label: 'Bài 5.8* — Gia tốc bi cầu đặc lăn không trượt trên dốc (a = 5/7·g·sinα)' }
      ]
    },
    v09: {
      id: 'v09', num: '09', date: '29/11/2021', durationMin: 158, kind: 'problems',
      teacher: 'ThS. Phạm Thế An', ytId: 'Furxdw0r_L4',
      file: `Vật lý đại cương - 29${SL}11${SL}2021 [Furxdw0r_L4].mkv`,
      title: 'Buổi 09 (29/11/2021) — Đề Kiểm tra Giữa kỳ + Lý thuyết & Bài tập Chương 6 (Hấp dẫn)',
      chapters: ['ch06'],
      sections: [
        { sec: 740, label: 'Đề Kiểm tra Giữa kỳ Cơ – Nhiệt (quay trực tiếp bộ câu hỏi trắc nghiệm)' },
        { sec: 4695, label: 'Lý thuyết Chương 6: Định luật vạn vật hấp dẫn & Thế năng hấp dẫn' },
        { sec: 5900, label: 'Ba định luật Kepler về chuyển động hành tinh (T² ∝ a³)' },
        { sec: 6500, label: 'Vận tốc vũ trụ cấp I (7,9 km/s), cấp II (11,2 km/s) & cấp III' },
        { sec: 7560, prob: '6.1', label: 'Bài 6.1* — Tích phân lực hấp dẫn của thanh dài L lên quả cầu m₂' },
        { sec: 8160, prob: '6.3', label: 'Bài 6.3* — Điểm cân bằng hấp dẫn Trái Đất – Mặt Trăng (x = 54R)' },
        { sec: 8985, prob: '6.4', label: 'Bài 6.4* — Chu kỳ hành tinh quỹ đạo elip theo cận điểm & viễn điểm' }
      ]
    },
    v10: {
      id: 'v10', num: '10', date: '13/12/2021', durationMin: 136, kind: 'theory',
      teacher: 'TS. Trần Hải Đức', ytId: '9Yb-VNU3UCk',
      file: `Vật lý đại cương - 13${SL}12${SL}2021 [9Yb-VNU3UCk].mkv`,
      title: 'Buổi 10 (13/12/2021) — Lý thuyết Nhiệt độ, Nhiệt lượng & Công trong 4 quá trình khí',
      chapters: ['ch08', 'ch09'],
      sections: [
        { sec: 270, label: 'Mục 7.1: Nhiệt độ & các thang đo Celsius, Kelvin, Fahrenheit' },
        { sec: 1470, label: 'Mục 7.2: Nguyên lý thứ Không của NĐLH & Sự nở nhiệt' },
        { sec: 1710, label: 'Mục 8.1: Nhiệt lượng Q = mcΔT, quy ước dấu & Ẩn nhiệt chuyển pha' },
        { sec: 3390, label: 'Mục 8.2: Công vi phân dW = p·dV & Phương trình Mendeleev–Clapeyron' },
        { sec: 7080, label: 'Thiết lập công thức tính Công W₁₂ cho 4 quá trình (Đẳng nhiệt/tích/áp, Đoạn nhiệt)' },
        { sec: 7710, label: 'Mục 8.3: Nội năng của hệ nhiệt động và khí lý tưởng' }
      ]
    },
    v11: {
      id: 'v11', num: '11', date: '20/12/2021', durationMin: 82, kind: 'theory',
      teacher: 'TS. Trần Hải Đức', ytId: 'ZfdMU9nhZXI',
      file: `Vật lý đại cương - 20${SL}12${SL}2021 [ZfdMU9nhZXI].mkv`,
      title: 'Buổi 11 (20/12/2021) — Lý thuyết Nguyên lý I, Thuyết động học chất khí & Chu trình Carnot',
      chapters: ['ch09', 'ch10', 'ch11'],
      sections: [
        { sec: 750, label: 'Mục 8.4 & 8.5: Nguyên lý I NĐLH (Q = ΔE + W) & Định luật dẫn nhiệt' },
        { sec: 1230, label: 'Mục 9.1: Cơ sở Thuyết động học phân tử & Mô hình khí lý tưởng' },
        { sec: 1710, label: 'Mục 9.2: Thiết lập công thức áp suất p = 1/3·n₀m·v² & p = n₀k_B·T' },
        { sec: 2430, label: 'Mục 9.3: Động năng tịnh tiến trung bình (3/2·k_B·T)' },
        { sec: 2670, label: 'Mục 9.4: Phân bố đều năng lượng theo bậc tự do (i) & Công thức khí áp Boltzmann' },
        { sec: 2910, label: 'Mục 9.5: Nhiệt dung mol C_V = iR/2, C_P = (i+2)R/2 & Hệ thức Mayer' },
        { sec: 4110, label: 'Mục 10.1: Hai phát biểu Nguyên lý II (Động cơ nhiệt & Máy lạnh)' },
        { sec: 4590, label: 'Mục 10.2: Chu trình Carnot & Hiệu suất cực đại η_C = 1 - T_C/T_H' }
      ]
    },
    v12: {
      id: 'v12', num: '12', date: '27/12/2021', durationMin: 130, kind: 'problems',
      teacher: 'ThS. Phạm Thế An', ytId: '_QQGWvUBhrU',
      file: `Vật lý đại cương - 27${SL}12${SL}2021 [_QQGWvUBhrU].mkv`,
      title: 'Buổi 12 (27/12/2021) — Chữa Trọn bộ Bài tập Nhiệt học (Chương 9, 10 & 11)',
      chapters: ['ch09', 'ch10', 'ch11'],
      sections: [
        { sec: 0, prob: '9.1', label: 'Bài 9.1* — Đun nóng & làm tan dở nước đá ở 0°C (cấp 210 kJ < 301 kJ)' },
        { sec: 740, prob: '9.3', label: 'Bài 9.3* — Tính công trên giản đồ p-V của hai chu trình ngược chiều nhau' },
        { sec: 1300, prob: '9.4', label: 'Bài 9.4* — Nhiệt lượng hệ nhận trong chu trình tam giác ABCA' },
        { sec: 1685, prob: '9.5', label: 'Bài 9.5* — Đi từ A sang B theo 3 con đường (Nội năng là hàm trạng thái)' },
        { sec: 2145, prob: '9.6', label: 'Bài 9.6* — Chu trình có nhánh đoạn nhiệt Q_BC = 0 tìm Q_CA' },
        { sec: 2960, prob: '10.1', label: 'Bài 10.1* — Phương trình trạng thái khí lý tưởng p₁V₁/T₁ = p₂V₂/T₂' },
        { sec: 3240, prob: '10.2', label: 'Bài 10.2* — Khí dãn đẳng nhiệt ở 10°C: giải hàm ln tìm V₂, p₂' },
        { sec: 3665, prob: '10.4', label: 'Bài 10.4* — Đốt nóng đẳng áp 1 mol khí O₂ (i = 5) tăng gấp đôi thể tích' },
        { sec: 4480, prob: '11.2', label: 'Bài 11.2* — Hiệu suất chu trình Đẳng tích – Đẳng nhiệt – Đẳng áp' },
        { sec: 5660, prob: '11.3', label: 'Bài 11.3* — Hiệu suất chu trình có nhánh đoạn nhiệt BC (pV^γ = const)' },
        { sec: 6620, prob: '11.4', label: 'Bài 11.4* — Công suất & Hiệu suất động cơ chu trình Stirling' }
      ]
    }
  };

  const PROBLEM_VIDEOS = {
    '2-2': { vid: 'v02', sec: 370 },
    '2-4': { vid: 'v02', sec: 852 },
    '2-5': { vid: 'v02', sec: 2052 },
    '2-6': { vid: 'v02', sec: 2998 },
    '3-1': { vid: 'v02', sec: 4360 },
    '3-2': { vid: 'v02', sec: 6080 },
    '3-4': { vid: 'v05', sec: 0 },
    '3-5': { vid: 'v05', sec: 1060 },
    '3-6': { vid: 'v05', sec: 2420 },
    '3-8': { vid: 'v05', sec: 3420 },
    '4-1': { vid: 'v05', sec: 5390 },
    '4-2': { vid: 'v05', sec: 6460 },
    '4-4': { vid: 'v06', sec: 435 },
    '4-5': { vid: 'v06', sec: 1335 },
    '4-6': { vid: 'v06', sec: 2325, parts: [{ label: 'Câu a (H ≥ 2,5R)', sec: 2325 }, { label: 'Câu b (Rời máng)', sec: 3005 }] },
    '4-8': { vid: 'v06', sec: 3855 },
    '4-9': { vid: 'v06', sec: 4695 },
    '5-1': { vid: 'v08', sec: 660 },
    '5-2': { vid: 'v08', sec: 2025 },
    '5-3': { vid: 'v08', sec: 2925, parts: [{ label: 'a) Thanh mL²/12', sec: 2925 }, { label: 'b) Trụ mR²/2', sec: 4605 }, { label: 'c) Cầu 2mR²/5', sec: 5360 }] },
    '5-4': { vid: 'v08', sec: 6465 },
    '5-5': { vid: 'v08', sec: 7425 },
    '5-7': { vid: 'v08', sec: 8460 },
    '5-8': { vid: 'v08', sec: 9235 },
    '6-1': { vid: 'v09', sec: 7560 },
    '6-3': { vid: 'v09', sec: 8160 },
    '6-4': { vid: 'v09', sec: 8985 },
    '9-1': { vid: 'v12', sec: 0 },
    '9-3': { vid: 'v12', sec: 740 },
    '9-4': { vid: 'v12', sec: 1300 },
    '9-5': { vid: 'v12', sec: 1685 },
    '9-6': { vid: 'v12', sec: 2145 },
    '10-1': { vid: 'v12', sec: 2960 },
    '10-2': { vid: 'v12', sec: 3240 },
    '10-4': { vid: 'v12', sec: 3665 },
    '11-2': { vid: 'v12', sec: 4480 },
    '11-3': { vid: 'v12', sec: 5660 },
    '11-4': { vid: 'v12', sec: 6620 }
  };

  const STORAGE_THEME = 'vldc_hus_theme';
  const STORAGE_DONE = 'vldc_hus_done_chapters';
  const STORAGE_VID_MODE = 'vldc_hus_video_mode';

  // Boolean: hide local video files when accessed via network or website (http:// or https://)
  const IS_WEB_ACCESS = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const HIDE_LOCAL_VIDEO = IS_WEB_ACCESS;

  function formatHMS(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const mm = h > 0 ? String(m).padStart(2, '0') : String(m);
    const rr = String(r).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${rr}` : `${mm}:${rr}`;
  }

  function getYouTubeWatchUrl(ytId, sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return s > 0
      ? `https://www.youtube.com/watch?v=${ytId}&t=${s}s`
      : `https://www.youtube.com/watch?v=${ytId}`;
  }

  function getYouTubeEmbedUrl(ytId, sec, autoplay) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const params = new URLSearchParams();
    if (s > 0) params.set('start', String(s));
    if (autoplay) params.set('autoplay', '1');
    params.set('rel', '0');
    return `https://www.youtube.com/embed/${ytId}?${params.toString()}`;
  }

  function getLocalVideoUrl(file) {
    const prefix = getRelativePrefix();
    return `${prefix}docs/videos/${encodeURIComponent(file)}`;
  }

  function getPreferredVideoMode() {
    if (HIDE_LOCAL_VIDEO) return 'youtube';
    try {
      const saved = sessionStorage.getItem(STORAGE_VID_MODE);
      if (saved === 'local' || saved === 'youtube') return saved;
    } catch (_) {}
    // Default to local offline file on file:// to avoid YouTube Error 153 missing-Referer block;
    // default to YouTube embed on http(s):// (with one-click toggle to either mode).
    return window.location.protocol === 'file:' ? 'local' : 'youtube';
  }

  function setPreferredVideoMode(mode) {
    if (HIDE_LOCAL_VIDEO && mode === 'local') mode = 'youtube';
    try {
      sessionStorage.setItem(STORAGE_VID_MODE, mode);
    } catch (_) {}
  }

  function mountDualVideoPlayer(container, opts) {
    if (!container) return;
    const vidKey = opts.vidKey;
    const videoInfo = VIDEOS[vidKey];
    if (!videoInfo) return;

    let currentSec = Math.max(0, Math.floor(Number(opts.startSec) || 0));
    let currentLabel = opts.label || videoInfo.title;
    let mode = HIDE_LOCAL_VIDEO ? 'youtube' : (opts.mode || getPreferredVideoMode());
    let started = !!opts.autoplay;

    function renderStage() {
      if (HIDE_LOCAL_VIDEO && mode === 'local') mode = 'youtube';
      const ytWatch = getYouTubeWatchUrl(videoInfo.ytId, currentSec);
      const isFileProto = window.location.protocol === 'file:';
      const showFileHint = isFileProto && mode === 'youtube';
      const localModeBtnHtml = HIDE_LOCAL_VIDEO
        ? ''
        : `<button type="button" class="video-mode-btn ${mode === 'local' ? 'is-active' : ''}" data-vmode="local" title="Phát trực tiếp từ thư mục docs/videos trên máy">File Offline (.mkv)</button>`;

      container.innerHTML = `
        <div class="video-player-shell">
          <div class="video-player-bar">
            <div class="video-now-playing">
              <span class="chip ${videoInfo.kind === 'problems' ? 'ok' : 'info'}">${videoInfo.kind === 'problems' ? 'Video Chữa BT' : 'Video Lý Thuyết'}</span>
              <span>${currentLabel}</span>
              <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--blueprint);">[${formatHMS(currentSec)}]</span>
            </div>
            <div class="video-source-tabs">
              ${localModeBtnHtml}
              <button type="button" class="video-mode-btn ${mode === 'youtube' ? 'is-active' : ''}" data-vmode="youtube" title="Nhúng trình phát YouTube">YouTube Nhúng</button>
              <a class="video-mode-btn yt-ext" href="${ytWatch}" target="_blank" rel="noopener">Mở YouTube (${formatHMS(currentSec)}) ↗</a>
            </div>
          </div>
          ${showFileHint ? `<div class="video-file-hint">Lưu ý: Trình duyệt mở qua <code>file://</code> có thể bị YouTube chặn nhúng thiếu Referer (Lỗi 153). Nếu khung dưới không phát, hãy bấm <strong>File Offline (.mkv)</strong> hoặc <strong>Mở YouTube ↗</strong>.</div>` : ''}
          <div class="video-stage"></div>
        </div>
      `;

      const stage = container.querySelector('.video-stage');
      container.querySelectorAll('[data-vmode]').forEach((btn) => {
        btn.addEventListener('click', function () {
          const nextMode = btn.getAttribute('data-vmode');
          if (HIDE_LOCAL_VIDEO && nextMode === 'local') return;
          mode = nextMode;
          setPreferredVideoMode(mode);
          started = true;
          renderStage();
        });
      });

      if (!started) {
        const posterBtn = document.createElement('button');
        posterBtn.type = 'button';
        posterBtn.className = 'video-poster-btn';
        const posterSourceNote = HIDE_LOCAL_VIDEO
          ? `YouTube (${videoInfo.ytId})`
          : `Hỗ trợ File Offline (.mkv) &amp; YouTube (${videoInfo.ytId})`;
        posterBtn.innerHTML = `
          <span class="video-poster-title">▶ Bấm để phát: ${currentLabel}</span>
          <span class="video-poster-sub">${videoInfo.teacher} · Mốc ${formatHMS(currentSec)} · ${posterSourceNote}</span>
        `;
        posterBtn.addEventListener('click', function () {
          started = true;
          renderStage();
        });
        stage.appendChild(posterBtn);
        return;
      }

      if (mode === 'local' && !HIDE_LOCAL_VIDEO) {
        const vidEl = document.createElement('video');
        vidEl.controls = true;
        vidEl.preload = 'metadata';
        vidEl.src = getLocalVideoUrl(videoInfo.file);
        let seekedOnce = false;
        vidEl.addEventListener('loadedmetadata', function () {
          if (!seekedOnce && currentSec > 0 && currentSec < vidEl.duration) {
            seekedOnce = true;
            vidEl.currentTime = currentSec;
          }
          const p = vidEl.play();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        });
        vidEl.addEventListener('error', function () {
          // Automatic fallback to YouTube embed when local .mkv is absent (e.g. hosted online)
          if (mode === 'local') {
            mode = 'youtube';
            renderStage();
          }
        });
        stage.appendChild(vidEl);
      } else {
        const iframe = document.createElement('iframe');
        iframe.src = getYouTubeEmbedUrl(videoInfo.ytId, currentSec, true);
        iframe.title = videoInfo.title;
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        iframe.allowFullscreen = true;
        stage.appendChild(iframe);
      }
    }

    renderStage();

    container._seekVideo = function (newVidKey, newSec, newLabel) {
      if (newVidKey && newVidKey !== vidKey) {
        mountDualVideoPlayer(container, { vidKey: newVidKey, startSec: newSec, label: newLabel, mode: mode, autoplay: true });
        return;
      }
      currentSec = Math.max(0, Math.floor(Number(newSec) || 0));
      if (newLabel) currentLabel = newLabel;
      started = true;
      const existingVideo = container.querySelector('video');
      if (mode === 'local' && existingVideo && existingVideo.readyState >= 1) {
        existingVideo.currentTime = currentSec;
        const p = existingVideo.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
        const nowSpan = container.querySelector('.video-now-playing');
        if (nowSpan) {
          nowSpan.innerHTML = `
            <span class="chip ${videoInfo.kind === 'problems' ? 'ok' : 'info'}">${videoInfo.kind === 'problems' ? 'Video Chữa BT' : 'Video Lý Thuyết'}</span>
            <span>${currentLabel}</span>
            <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--blueprint);">[${formatHMS(currentSec)}]</span>
          `;
        }
        const extLink = container.querySelector('.video-mode-btn.yt-ext');
        if (extLink) {
          extLink.href = getYouTubeWatchUrl(videoInfo.ytId, currentSec);
          extLink.textContent = `Mở YouTube (${formatHMS(currentSec)}) ↗`;
        }
      } else {
        renderStage();
      }
    };
  }

  function getDoneMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_DONE) || '{}');
    } catch (_) {
      return {};
    }
  }

  function setChapterDone(chId, done) {
    const map = getDoneMap();
    if (done) map[chId] = true;
    else delete map[chId];
    try {
      localStorage.setItem(STORAGE_DONE, JSON.stringify(map));
    } catch (_) {}
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch (_) {}
    document.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
      btn.textContent = theme === 'dark' ? 'Giao diện: Sáng' : 'Giao diện: Tối';
    });
  }

  function initTheme() {
    let saved = 'light';
    try {
      saved = localStorage.getItem(STORAGE_THEME) || 'light';
    } catch (_) {}
    applyTheme(saved);
  }

  function getRelativePrefix() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/lessons/') || path.includes('/reference/')) {
      return '../';
    }
    return './';
  }

  function injectNavigation() {
    const prefix = getRelativePrefix();
    const currentId = document.body.getAttribute('data-chapter') || '';
    const doneMap = getDoneMap();

    const sidebarTarget = document.getElementById('course-sidebar');
    if (sidebarTarget) {
      let navHtml = `
        <div class="brand-block">
          <span class="brand-eyebrow">HUS · Vật Lý Đại Cương I</span>
          <a class="brand-title" href="${prefix}index.html">Cơ – Nhiệt Từ Gốc</a>
        </div>
        <div class="sidebar-controls">
          <button type="button" class="btn-utility" data-action="toggle-theme">Giao diện: Tối</button>
          <a class="btn-utility" style="text-align:center;text-decoration:none;" href="${prefix}reference/bang-cong-thuc-toan-khoa.html">Sổ tay CT</a>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.4rem;">
          <a class="btn-utility" style="text-align:center;text-decoration:none;border-color:var(--accent);background:var(--accent-dim);font-weight:600;" href="${prefix}reference/meo-ghi-nho-ly-thuyet-va-bai-tap.html">Mẹo &amp; Lý thuyết</a>
          <a class="btn-utility" style="text-align:center;text-decoration:none;border-color:var(--blueprint);background:var(--blueprint-dim);font-weight:600;" href="${prefix}reference/tai-lieu-va-blogs-chon-loc.html">Blogs &amp; Sách</a>
        </div>
        <div>
          <a class="btn-utility" style="display:block;width:100%;text-align:center;text-decoration:none;border-color:var(--ok);background:var(--ok-dim);font-weight:700;" href="${prefix}reference/video-bai-giang-va-chua-bai-tap.html">▶ 12 Video Bài Giảng &amp; Chữa BT</a>
        </div>
        <div>
          <a class="btn-utility" style="display:block;width:100%;text-align:center;text-decoration:none;border-color:var(--accent);background:var(--accent-dim);font-weight:700;" href="${prefix}reference/giai-cau-hoi-ly-thuyet.html">Giải 34 Câu Hỏi Lý Thuyết (51 mục)</a>
        </div>
      `;

      let lastPart = '';
      CHAPTERS.forEach((ch) => {
        if (ch.part !== lastPart) {
          if (lastPart !== '') navHtml += `</ul>`;
          navHtml += `<div class="nav-group-label">${ch.part}</div><ul class="chapter-nav-list">`;
          lastPart = ch.part;
        }
        const activeCls = ch.id === currentId ? 'is-active' : '';
        const doneCls = doneMap[ch.id] ? 'is-done' : '';
        navHtml += `
          <li>
            <a class="chapter-nav-link ${activeCls} ${doneCls}" data-ch-link="${ch.id}" href="${prefix}lessons/${ch.file}">
              <span><span class="ch-num">${ch.num}.</span> ${ch.title}</span>
              <span class="ch-done-dot" title="Đã hoàn thành"></span>
            </a>
          </li>
        `;
      });
      navHtml += `</ul>`;

      if (currentId && currentId.startsWith('ch')) {
        const isDone = !!doneMap[currentId];
        navHtml += `
          <div style="margin-top:auto;padding-top:1rem;border-top:1px solid var(--border);">
            <button type="button" class="btn-utility" style="width:100%;" id="btn-mark-done">
              ${isDone ? '✓ Đã nắm vững chương này' : 'Đánh dấu đã hiểu chương này'}
            </button>
          </div>
        `;
      }

      sidebarTarget.innerHTML = navHtml;

      const markBtn = document.getElementById('btn-mark-done');
      if (markBtn) {
        markBtn.addEventListener('click', function () {
          const nowDone = !getDoneMap()[currentId];
          setChapterDone(currentId, nowDone);
          markBtn.textContent = nowDone ? '✓ Đã nắm vững chương này' : 'Đánh dấu đã hiểu chương này';
          const link = sidebarTarget.querySelector(`[data-ch-link="${currentId}"]`);
          if (link) link.classList.toggle('is-done', nowDone);
        });
      }
    }

    // Mobile Topbar
    const mobileBar = document.getElementById('mobile-topbar');
    if (mobileBar && sidebarTarget) {
      mobileBar.innerHTML = `
        <a href="${prefix}index.html" style="font-family:var(--font-serif);font-weight:700;color:var(--text);text-decoration:none;">Cơ – Nhiệt HUS</a>
        <div style="display:flex;gap:0.5rem;">
          <button type="button" class="btn-utility" data-action="toggle-theme">Giao diện</button>
          <button type="button" class="btn-utility" id="btn-open-menu">Danh mục 11 chương</button>
        </div>
      `;
      const menuBtn = document.getElementById('btn-open-menu');
      if (menuBtn) {
        menuBtn.addEventListener('click', function () {
          sidebarTarget.classList.toggle('is-open');
        });
      }
    }

    // Prev / Next Pager at bottom of lessons
    const pagerTarget = document.getElementById('chapter-pager');
    if (pagerTarget && currentId) {
      const idx = CHAPTERS.findIndex((c) => c.id === currentId);
      if (idx !== -1) {
        const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
        const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
        let pHtml = '';
        if (prev) {
          pHtml += `
            <a class="pager-link" href="${prefix}lessons/${prev.file}">
              <span class="pager-dir">← Chương trước (${prev.num})</span>
              <span class="pager-title">${prev.title}</span>
            </a>
          `;
        } else {
          pHtml += `
            <a class="pager-link" href="${prefix}index.html">
              <span class="pager-dir">← Trang chủ</span>
              <span class="pager-title">Tổng quan lộ trình 11 chương</span>
            </a>
          `;
        }
        if (next) {
          pHtml += `
            <a class="pager-link" href="${prefix}lessons/${next.file}">
              <span class="pager-dir">Chương tiếp theo (${next.num}) →</span>
              <span class="pager-title">${next.title}</span>
            </a>
          `;
        } else {
          pHtml += `
            <a class="pager-link" href="${prefix}reference/bang-cong-thuc-toan-khoa.html">
              <span class="pager-dir">Tổng kết toàn khóa →</span>
              <span class="pager-title">Sổ tay Công thức & Bẫy thi cử</span>
            </a>
          `;
        }
        pagerTarget.innerHTML = pHtml;
      }
    }

    // Bind theme buttons
    document.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
      btn.addEventListener('click', function () {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    });
    initTheme();
  }

  function initLinkedRefs() {
    const refs = document.querySelectorAll('[data-ref]');
    refs.forEach((el) => {
      const key = el.getAttribute('data-ref');
      if (!key) return;
      const highlight = (on) => {
        document.querySelectorAll(`[data-ref="${key}"]`).forEach((peer) => {
          peer.classList.toggle('is-lit', on);
        });
      };
      el.addEventListener('mouseenter', () => highlight(true));
      el.addEventListener('mouseleave', () => highlight(false));
      el.addEventListener('focus', () => highlight(true));
      el.addEventListener('blur', () => highlight(false));
    });
  }

  function initProblems() {
    // Toggle Hint / Full Solution panels
    document.querySelectorAll('[data-toggle-target]').forEach((btn) => {
      btn.addEventListener('click', function () {
        const targetId = btn.getAttribute('data-toggle-target');
        const panel = document.getElementById(targetId);
        if (!panel) return;
        const open = panel.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');

        // If this panel is a lazy video panel, mount or teardown the player
        if (panel.classList.contains('video-panel')) {
          const mountBox = panel.querySelector('[data-video-mount]');
          if (open && mountBox) {
            const vidKey = panel.getAttribute('data-vid');
            const startSec = parseInt(panel.getAttribute('data-sec') || '0', 10);
            const label = panel.getAttribute('data-label') || '';
            mountDualVideoPlayer(mountBox, { vidKey: vidKey, startSec: startSec, label: label, autoplay: true });
          } else if (!open && mountBox) {
            mountBox.innerHTML = '';
          }
        }
      });
    });

    // Sub-part timestamp buttons inside a problem's video-panel (e.g. 4.6a/b, 5.3a/b/c)
    document.querySelectorAll('[data-panel-seek]').forEach((chip) => {
      chip.addEventListener('click', function () {
        const panel = chip.closest('.video-panel');
        if (!panel) return;
        const mountBox = panel.querySelector('[data-video-mount]');
        const vidKey = panel.getAttribute('data-vid');
        const sec = parseInt(chip.getAttribute('data-panel-seek') || '0', 10);
        const label = chip.getAttribute('data-label') || panel.getAttribute('data-label') || '';
        panel.querySelectorAll('[data-panel-seek]').forEach((c) => c.classList.toggle('is-active', c === chip));
        if (mountBox && typeof mountBox._seekVideo === 'function') {
          mountBox._seekVideo(vidKey, sec, label);
        } else if (mountBox) {
          mountDualVideoPlayer(mountBox, { vidKey: vidKey, startSec: sec, label: label, autoplay: true });
        }
      });
    });

    // Expand All / Star Only filter buttons
    document.querySelectorAll('[data-problem-filter]').forEach((btn) => {
      btn.addEventListener('click', function () {
        const mode = btn.getAttribute('data-problem-filter');
        const container = btn.closest('section') || document;
        if (mode === 'all' || mode === 'star') {
          container.querySelectorAll('[data-problem-filter="all"], [data-problem-filter="star"]').forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
          container.querySelectorAll('.problem-card').forEach((card) => {
            if (mode === 'star') {
              card.style.display = card.classList.contains('is-star') ? '' : 'none';
            } else {
              card.style.display = '';
            }
          });
        } else if (mode === 'expand-all') {
          const anyClosed = Array.from(container.querySelectorAll('.problem-panel.sol-panel')).some((p) => !p.classList.contains('is-open'));
          container.querySelectorAll('.problem-panel.sol-panel').forEach((p) => {
            p.classList.toggle('is-open', anyClosed);
          });
          btn.textContent = anyClosed ? 'Thu gọn tất cả lời giải' : 'Mở toàn bộ lời giải chi tiết';
        }
      });
    });
  }

  function initVideoTheaters() {
    document.querySelectorAll('.video-theater').forEach((theater) => {
      const mountBox = theater.querySelector('[data-theater-mount]');
      if (!mountBox) return;
      let defVid = theater.getAttribute('data-default-vid') || 'v02';
      let defSec = parseInt(theater.getAttribute('data-default-sec') || '0', 10);
      let defLabel = theater.getAttribute('data-default-label') || (VIDEOS[defVid] ? VIDEOS[defVid].title : '');
      let autoStart = theater.getAttribute('data-autoplay') === '1';

      // Support URL query params ?v=v08&t=2925 on master video page
      if (theater.id === 'master-video-theater') {
        const params = new URLSearchParams(window.location.search);
        const qv = params.get('v');
        const qt = params.get('t');
        if (qv && VIDEOS[qv]) {
          defVid = qv;
          defSec = qt ? parseInt(qt, 10) || 0 : 0;
          defLabel = VIDEOS[qv].title;
          autoStart = true;
        }
      }

      mountDualVideoPlayer(mountBox, {
        vidKey: defVid,
        startSec: defSec,
        label: defLabel,
        autoplay: autoStart
      });

      const chips = theater.parentElement
        ? theater.parentElement.querySelectorAll('[data-seek-vid]')
        : theater.querySelectorAll('[data-seek-vid]');

      chips.forEach((chip) => {
        chip.addEventListener('click', function () {
          const vKey = chip.getAttribute('data-seek-vid');
          const sec = parseInt(chip.getAttribute('data-seek-sec') || '0', 10);
          const lbl = chip.getAttribute('data-seek-label') || (VIDEOS[vKey] ? VIDEOS[vKey].title : '');
          chips.forEach((c) => c.classList.toggle('is-active', c === chip));
          if (typeof mountBox._seekVideo === 'function') {
            mountBox._seekVideo(vKey, sec, lbl);
          } else {
            mountDualVideoPlayer(mountBox, { vidKey: vKey, startSec: sec, label: lbl, autoplay: true });
          }
          const rect = theater.getBoundingClientRect();
          if (rect.top < -80 || rect.top > window.innerHeight * 0.55) {
            theater.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    });
  }

  function initQuizzes() {
    document.querySelectorAll('.quiz-q').forEach((qBlock) => {
      const correctIdx = parseInt(qBlock.getAttribute('data-correct') || '0', 10);
      const opts = qBlock.querySelectorAll('.quiz-opt');
      const fb = qBlock.querySelector('.quiz-feedback');

      opts.forEach((opt, idx) => {
        opt.addEventListener('click', function () {
          opts.forEach((o, i) => {
            o.classList.remove('is-correct', 'is-wrong');
            if (i === correctIdx) o.classList.add('is-correct');
          });
          const isRight = idx === correctIdx;
          if (!isRight) opt.classList.add('is-wrong');
          if (fb) {
            fb.classList.remove('ok', 'err');
            fb.classList.add('is-shown', isRight ? 'ok' : 'err');
            const explain = qBlock.getAttribute('data-explain') || '';
            fb.innerHTML = (isRight ? '<strong>Chính xác!</strong> ' : '<strong>Chưa đúng — nhìn lại bản chất nhé:</strong> ') + explain;
            if (window.renderMathInElement) {
              window.renderMathInElement(fb, {
                delimiters: [
                  { left: '$$', right: '$$', display: true },
                  { left: '$', right: '$', display: false }
                ],
                throwOnError: false
              });
            }
          }
        });
      });
    });
  }

  function initFlashcards() {
    document.querySelectorAll('.flashcard').forEach((card) => {
      if (card.dataset.fcBound === '1') return;
      card.dataset.fcBound = '1';
      card.addEventListener('click', function (e) {
        if (e.target && e.target.closest('a')) return;
        card.classList.toggle('is-flipped');
      });
    });

    document.querySelectorAll('[data-flip-all]').forEach((btn) => {
      btn.addEventListener('click', function () {
        const scope = btn.closest('section') || document;
        const cards = scope.querySelectorAll('.flashcard');
        const anyClosed = Array.from(cards).some((c) => !c.classList.contains('is-flipped'));
        cards.forEach((c) => c.classList.toggle('is-flipped', anyClosed));
        btn.textContent = anyClosed ? 'Úp thẻ Flashcard để tự khảo bài' : 'Mở toàn bộ dàn ý Flashcard';
      });
    });
  }

  function renderMath() {
    if (window.renderMathInElement) {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.toggle('is-web-access', HIDE_LOCAL_VIDEO);
    initTheme();
    injectNavigation();
    initLinkedRefs();
    initProblems();
    initVideoTheaters();
    initQuizzes();
    initFlashcards();
    renderMath();
    window.addEventListener('load', renderMath);
  });

  window.VLDC = {
    IS_WEB_ACCESS,
    HIDE_LOCAL_VIDEO,
    CHAPTERS,
    VIDEOS,
    PROBLEM_VIDEOS,
    formatHMS,
    getYouTubeWatchUrl,
    mountDualVideoPlayer,
    getDoneMap,
    setChapterDone,
    renderMath
  };
})();
