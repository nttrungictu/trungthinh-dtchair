export const PRICE = 1_290_000;
export const LIST_PRICE = 2_090_000;
export const MAX_QUANTITY = 20;
export const HOTLINE = "0967970111";
export const HOTLINE_DISPLAY = "0967 970 111";

export const formatVnd = (n: number): string =>
  new Intl.NumberFormat("vi-VN").format(n) + "đ";

export const orderTotal = (quantity: number): number => quantity * PRICE;
