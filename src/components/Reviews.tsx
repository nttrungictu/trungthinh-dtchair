import { REVIEWS } from "@/content/site.vi";

export function Reviews() {
  return (
    <section className="reviews-section section" id="danh-gia" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="reviews-top reveal">
          <div>
            <p className="eyebrow">ĐÁNH GIÁ CỦA KHÁCH HÀNG</p>
            <h2 id="reviews-title">Những chia sẻ<br /><em>từ người đã chọn.</em></h2>
          </div>
          <div className="rating-summary">
            <div>
              <strong>4.8<span>/5</span></strong>
              <span className="stars" role="img" aria-label="Đánh giá 4,8 trên 5">★★★★★</span>
              <p>(15.5k) đánh giá</p>
            </div>
            <div><strong>148.5K</strong><p>Đã bán</p></div>
          </div>
        </div>
        <div className="reviews-grid reveal">
          {REVIEWS.map((r) => (
            <figure key={r.name}>
              <figcaption><span className="avatar">{r.initial}</span>{r.name}</figcaption>
              <span className="stars" aria-hidden="true">★★★★★</span>
              <blockquote>“{r.text}”</blockquote>
              <span className="review-origin">Đánh giá từ trang cửa hàng</span>
            </figure>
          ))}
        </div>
        <p className="source-note">Nội dung đánh giá và số liệu được giữ từ trang giới thiệu của cửa hàng; chưa đồng bộ theo thời gian thực.</p>
      </div>
    </section>
  );
}
