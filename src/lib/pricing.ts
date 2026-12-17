export const PRICE = 1_290_000;
export const LIST_PRICE = 2_090_000;
export const MAX_QUANTITY = 20;
export const HOTLINE = "0967970111";
export const HOTLINE_DISPLAY = "0967 970 111";

export const formatVnd = (n: number): string =>
  new Intl.NumberFormat("vi-VN").format(n) + "đ";

/** Ưu đãi X2 quyền lợi: mua từ 2 ghế, mỗi ghế giảm thêm 100.000đ (2 ghế giảm 200.000đ). */
export const BUNDLE_QTY = 2;
export const BUNDLE_DISCOUNT_PER_CHAIR = 100_000;
export const BUNDLE_UNIT_PRICE = PRICE - BUNDLE_DISCOUNT_PER_CHAIR;

export const orderDiscount = (quantity: number): number =>
  quantity >= BUNDLE_QTY ? quantity * BUNDLE_DISCOUNT_PER_CHAIR : 0;

export const orderTotal = (quantity: number): number => quantity * PRICE - orderDiscount(quantity);
