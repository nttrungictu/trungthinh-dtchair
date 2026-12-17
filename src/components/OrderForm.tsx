"use client";

import { useRef, useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitOrder } from "@/app/actions";
import { readAttribution } from "@/lib/attribution";
import { trackLead } from "@/lib/gtm";
import { HONEYPOT_ORDER_ID, normalizePhone, orderSchema, type OrderData, type OrderInput } from "@/lib/order-schema";
import { BUNDLE_DISCOUNT_PER_CHAIR, BUNDLE_QTY, HOTLINE, HOTLINE_DISPLAY, MAX_QUANTITY, PRICE, formatVnd, orderDiscount, orderTotal } from "@/lib/pricing";
import { EXCHANGE_POLICY, GIFT_NAMES, LOAD_CAPACITY } from "@/content/site.vi";

export function OrderForm({ connected }: { connected: boolean }) {
  const reviewRef = useRef<HTMLDialogElement>(null);
  const [pending, setPending] = useState<OrderData | null>(null);
  const [reviewNote, setReviewNote] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [sending, startSending] = useTransition();

  const { register, handleSubmit, control, setValue, reset, formState: { errors } } =
    useForm<OrderInput, unknown, OrderData>({
      resolver: zodResolver(orderSchema),
      defaultValues: { name: "", phone: "", address: "", quantity: 1, website: "", consent: false as unknown as true },
    });

  const qty = Number(useWatch({ control, name: "quantity" }));
  const validQty = Number.isInteger(qty) && qty >= 1 && qty <= MAX_QUANTITY;
  const step = (d: number) => setValue("quantity", Math.min(MAX_QUANTITY, Math.max(1, (validQty ? qty : 1) + d)), { shouldValidate: true });

  const onValid = (data: OrderData) => {
    setPending(data);
    setStatus(null);
    setReviewNote(
      connected
        ? "Kiểm tra thông tin trước khi gửi. Cửa hàng sẽ gọi xác nhận đơn, giá và thời gian giao hàng."
        : "Thông tin chưa được gửi vì form đang chờ kết nối nhận đơn. Gọi hotline bên dưới để được hỗ trợ đặt hàng.",
    );
    reviewRef.current?.showModal();
  };

  const confirm = () => {
    if (!pending || sending) return;
    startSending(async () => {
      const res = await submitOrder({ ...pending, phone: normalizePhone(pending.phone), attribution: readAttribution() });
      if (res.ok) {
        if (res.orderId !== HONEYPOT_ORDER_ID) trackLead(res.orderId);
        reviewRef.current?.close();
        reset();
        setPending(null);
        setStatus({ ok: true, text: `Đã nhận yêu cầu ${res.orderId}. Cửa hàng sẽ gọi xác nhận trước khi giao hàng.` });
      } else {
        setReviewNote(res.message);
      }
    });
  };

  const rows: [string, string][] = pending
    ? [
        ["Sản phẩm", "Ghế xếp thư giãn DT Chair đệm hạt trúc"],
        ["Họ tên", pending.name],
        ["Điện thoại", normalizePhone(pending.phone)],
        ["Địa chỉ", pending.address],
        ["Số lượng", String(pending.quantity)],
        ...(orderDiscount(pending.quantity) > 0
          ? [["Ưu đãi X2", `−${formatVnd(orderDiscount(pending.quantity))}`] as [string, string]]
          : []),
        ["Tổng dự kiến", formatVnd(orderTotal(pending.quantity))],
      ]
    : [];

  return (
    <>
      <form className="order-form reveal" onSubmit={(e) => void handleSubmit(onValid)(e)} noValidate>
        <p className="form-title">Thông tin nhận hàng</p>

        <label htmlFor="customer-name">Họ và tên <span>*</span></label>
        <input id="customer-name" autoComplete="name" placeholder="Nhập họ và tên của bạn" aria-invalid={!!errors.name} {...register("name")} />
        {errors.name && <p className="field-error" role="alert">{errors.name.message}</p>}

        <label htmlFor="customer-phone">Số điện thoại <span>*</span></label>
        <input id="customer-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Số điện thoại nhận hàng" aria-invalid={!!errors.phone} {...register("phone")} />
        {errors.phone && <p className="field-error" role="alert">{errors.phone.message}</p>}

        <label htmlFor="customer-address">Địa chỉ <span>*</span></label>
        <textarea id="customer-address" autoComplete="street-address" rows={3} placeholder="Số nhà, đường, phường/xã, tỉnh/thành phố" aria-invalid={!!errors.address} {...register("address")} />
        {errors.address && <p className="field-error" role="alert">{errors.address.message}</p>}

        <div className={`bundle-pick${validQty && qty >= BUNDLE_QTY ? " active" : ""}`}>
          <span className="bundle-badge">X2<small>QUYỀN LỢI</small></span>
          <p><b>Mua {BUNDLE_QTY} ghế giảm thêm {formatVnd(BUNDLE_QTY * BUNDLE_DISCOUNT_PER_CHAIR)}</b>Mỗi ghế giảm {formatVnd(BUNDLE_DISCOUNT_PER_CHAIR)} và nhận đủ ưu đãi đi kèm.</p>
          <button type="button" disabled={validQty && qty >= BUNDLE_QTY} onClick={() => setValue("quantity", BUNDLE_QTY, { shouldValidate: true })}>
            {validQty && qty >= BUNDLE_QTY ? "✓ Đã áp dụng" : `Chọn ${BUNDLE_QTY} ghế`}
          </button>
        </div>

        <div className="quantity-row">
          <label htmlFor="quantity">Số lượng</label>
          <div className="quantity-control">
            <button type="button" aria-label="Giảm số lượng" disabled={qty <= 1} onClick={() => step(-1)}>−</button>
            <input id="quantity" type="number" inputMode="numeric" min={1} max={MAX_QUANTITY} {...register("quantity")} />
            <button type="button" aria-label="Tăng số lượng" disabled={qty >= MAX_QUANTITY} onClick={() => step(1)}>+</button>
          </div>
        </div>

        <div className="honeypot" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="order-total">
          <div><span>Phí vận chuyển</span><strong>Miễn phí</strong></div>
          {validQty && orderDiscount(qty) > 0 && (
            <div className="order-discount"><span>Ưu đãi X2 quyền lợi</span><strong>−{formatVnd(orderDiscount(qty))}</strong></div>
          )}
          <div><span>Tổng dự kiến</span><output htmlFor="quantity">{validQty ? formatVnd(orderTotal(qty)) : "—"}</output></div>
        </div>

        <div className="purchase-assurance">
          <span className="assurance-kicker">AN TÂM MANG GHẾ VỀ NHÀ</span>
          <h3>Xem hàng trước.<br />Thanh toán sau.</h3>
          <p><b>{formatVnd(PRICE)}</b> đã gồm giao hàng tận nhà<br />và <b>4 phụ kiện tặng kèm:</b> {GIFT_NAMES}.</p>
          <div className="assurance-policies"><span>✓ Freeship toàn quốc</span><span>✓ Xem hàng trước khi thanh toán</span><span>✓ Bảo hành 12 tháng</span><span>✓ {EXCHANGE_POLICY}</span></div>
          <small>{LOAD_CAPACITY}. Cửa hàng xác nhận điều kiện đổi trả và bảo hành khi tư vấn đơn hàng.</small>
        </div>

        <label className="consent">
          <input type="checkbox" {...register("consent")} />
          <span>Tôi đồng ý cung cấp thông tin để cửa hàng liên hệ xác nhận và giao đơn hàng này.</span>
        </label>
        {errors.consent && <p className="field-error" role="alert" style={{ marginTop: -14, marginBottom: 14 }}>{errors.consent.message}</p>}

        <button className="button button-orange full" type="submit">Kiểm tra đơn hàng</button>
        <p className="form-note">
          {connected
            ? "Đơn được xác nhận qua điện thoại. Chưa cần thanh toán tại bước này."
            : "Form đang chờ kết nối nhận đơn. Bạn có thể kiểm tra thông tin và gọi hotline để đặt hàng."}
        </p>
        <p className={`form-status${status?.ok ? " ok" : ""}`} role="status" aria-live="polite">{status?.text}</p>
      </form>

      <dialog ref={reviewRef} className="order-review" aria-labelledby="review-title">
        <button type="button" className="dialog-close" aria-label="Đóng kiểm tra đơn" onClick={() => reviewRef.current?.close()}>×</button>
        <p className="eyebrow">DT CHAIR</p>
        <h2 id="review-title">Kiểm tra đơn hàng</h2>
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p>{reviewNote}</p>
        {connected && (
          <button className="button button-orange full" type="button" onClick={confirm} disabled={sending}>
            {sending ? "Đang gửi…" : "Gửi đơn hàng"}
          </button>
        )}
        <a className="button button-green full" href={`tel:${HOTLINE}`}>Gọi {HOTLINE_DISPLAY}</a>
        <button className="edit-order" type="button" onClick={() => reviewRef.current?.close()}>Quay lại chỉnh sửa</button>
      </dialog>
    </>
  );
}
