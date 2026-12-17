import Image from "next/image";
import { GIFT_NAMES, photo } from "@/content/site.vi";
import { OrderForm } from "./OrderForm";
import { HOTLINE, HOTLINE_DISPLAY, PRICE, formatVnd } from "@/lib/pricing";

export function OrderSection() {
  return (
    <section className="order-section section" id="dat-hang" aria-labelledby="order-title">
      <div className="wrap order-grid">
        <div className="order-intro reveal">
          <p className="eyebrow">MANG SỰ THẢNH THƠI VỀ NHÀ</p>
          <h2 id="order-title">Thông tin <br /><em>đặt hàng.</em></h2>
          <p>Điền thông tin nhận hàng để cửa hàng liên hệ xác nhận đơn của bạn.</p>
          <div className="order-product">
            <Image src={photo("04")} width={150} height={180} alt="Thư giãn đọc sách trên ghế DT Chair" />
            <div>
              <strong>Ghế xếp thư giãn DT Chair</strong>
              <span>Đệm hạt trúc tự nhiên, có đỡ chân</span>
              <span>Tặng kèm: {GIFT_NAMES}</span>
              <b>{formatVnd(PRICE)} / ghế</b>
            </div>
          </div>
          <p className="order-contact">Cần tư vấn thêm?<br /><a href={`tel:${HOTLINE}`}>{HOTLINE_DISPLAY}</a></p>
          <details className="source-stock">
            <summary>Thông tin số lượng trên trang gốc</summary>
            <p>“Đang có 34 người thêm vào giỏ hàng!”<br />“Số lượng sản phẩm còn lại: 30/250 sản phẩm!”</p>
            <p>Đây là nội dung trang gốc tại lúc dựng lại, không phải số liệu tồn kho trực tiếp. Vui lòng xác nhận với cửa hàng.</p>
          </details>
        </div>
        <OrderForm connected={/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(process.env.ORDER_ENDPOINT ?? "")} />
      </div>
    </section>
  );
}
