export const photo = (id: string): string => `/assets/photo-${id}.avif`;

export const GALLERY = [
  { id: "02", label: "Ghế bên cửa sổ", alt: "Ghế DT Chair ngồi thư giãn bên cửa sổ" },
  { id: "03", label: "Tổng quan và phụ kiện", alt: "Tổng quan và phụ kiện" },
  { id: "04", label: "Ngồi đọc sách", alt: "Ngồi đọc sách" },
  { id: "05", label: "Cơ chế ngả lưng", alt: "Cơ chế ngả lưng" },
  { id: "06", label: "Kết cấu khung ghế", alt: "Kết cấu khung ghế" },
  { id: "07", label: "Góc nhìn chính diện", alt: "Góc nhìn chính diện" },
  { id: "08", label: "Đệm hạt trúc", alt: "Đệm hạt trúc tự nhiên trên mặt ghế" },
  { id: "09", label: "Ghế khi gấp gọn", alt: "Ghế khi gấp gọn" },
] as const;

/** [tên, lợi ích, ảnh tách nền cắt từ photo-10, rộng, cao] */
export const GIFTS = [
  ["Gối tựa đầu", "Êm cổ, đỡ gáy khi ngả lưng", "/assets/gift-1.avif", 278, 157],
  ["Kệ để cốc và điện thoại", "Gắn tay ghế, luôn trong tầm với", "/assets/gift-2.avif", 234, 186],
  ["Miếng che mắt", "Chặn ánh sáng, ngủ trưa sâu giấc", "/assets/gift-3.avif", 188, 216],
  ["Đôi nút bịt tai", "Giảm tiếng ồn, thư giãn trọn vẹn", "/assets/gift-4.avif", 182, 124],
] as const;

/** Tên 4 phụ kiện tặng kèm, viết liền để hiện cạnh giá và nút đặt hàng. */
export const GIFT_NAMES = GIFTS.map(([t], i) => (i === 0 ? t : t.charAt(0).toLowerCase() + t.slice(1))).join(", ");

export const LOAD_CAPACITY = "Khung thép sơn tĩnh điện chịu lực đến 200kg";
export const EXCHANGE_POLICY = "Lỗi nhà sản xuất 1 đổi 1 trong 7 ngày";

export const SPECS: [string, string[]][] = [
  ["Khung", ["Thép carbon ống dày,", "sơn tĩnh điện màu đen"]],
  ["Mặt ghế", ["Đệm hạt trúc (hạt tre) tự nhiên", "+ vải lưới nâu"]],
  ["Góc ngả", ["90–170 độ"]],
  ["Tải trọng", ["Chịu lực đến 200 kg"]],
  ["Kích thước khi mở", ["67 × 80 × 110 cm"]],
  ["Kích thước khi gấp", ["67 × 14 × 93 cm"]],
  ["Trọng lượng ghế", ["9 kg"]],
];

export const FEATURES = [
  "Đệm hạt trúc / hạt tre tự nhiên – nằm mát lưng, không hầm hơi",
  "Mở ra dùng ngay – không cần lắp đặt",
  "Có đỡ chân – thoải mái duỗi chân thư giãn",
  "Gấp gọn tiện lợi – không dùng thì cất đi cho rộng nhà",
  "Lý tưởng để ngủ trưa, đọc sách, xem phim",
  "Bảo hành 12 tháng – lỗi nhà sản xuất 1 đổi 1 trong 7 ngày",
];

export const REVIEWS = [
  { initial: "T", name: "T**c M**", text: "Mẫu mã đẹp, đã mua đến lần thứ 3. Đặc biệt mua vào lúc giờ vàng giảm giá thì lại quá hời." },
  { initial: "V", name: "V** H** N****", text: "Giá quá rẻ so với chất lượng, lần sau sẽ tiếp tục ủng hộ shop!" },
  { initial: "H", name: "H*** Ng****", text: "Mua được lúc sale quá là ok luôn." },
  { initial: "B", name: "B** K****", text: "Giao hàng nhanh, gói hàng cẩn thận, mua sale rẻ, ok shop." },
];
