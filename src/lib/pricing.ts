export const PRICE = 1_290_000;
export const LIST_PRICE = 2_090_000;
export const MAX_QUANTITY = 20;
export const HOTLINE = "0967970111";
export const HOTLINE_DISPLAY = "0967 970 111";

export const formatVnd = (n: number): string =>
  new Intl.NumberFormat("vi-VN").format(n) + "đ";

/**
 * Ưu đãi mua nhiều (X2 quyền lợi), mỗi ghế vẫn nhận đủ quà và chính sách đi kèm:
 * - mua 2 ghế: mỗi ghế giảm 100.000đ (2 ghế giảm 200.000đ)
 * - mua từ 3 ghế: mỗi ghế giảm 140.000đ
 */
export const BUNDLE_QTY = 2;
export const BUNDLE_DISCOUNT_PER_CHAIR = 100_000;
export const BUNDLE_UNIT_PRICE = PRICE - BUNDLE_DISCOUNT_PER_CHAIR;
export const BULK_QTY = 3;
export const BULK_DISCOUNT_PER_CHAIR = 140_000;
export const BULK_UNIT_PRICE = PRICE - BULK_DISCOUNT_PER_CHAIR;

export const discountPerChair = (quantity: number): number =>
  quantity >= BULK_QTY ? BULK_DISCOUNT_PER_CHAIR : quantity >= BUNDLE_QTY ? BUNDLE_DISCOUNT_PER_CHAIR : 0;

export const orderDiscount = (quantity: number): number => quantity * discountPerChair(quantity);

export const orderTotal = (quantity: number): number => quantity * PRICE - orderDiscount(quantity);
