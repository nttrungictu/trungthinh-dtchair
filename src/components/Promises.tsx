const ITEMS = [
  { t: "Miễn ship tận nhà", s: "Xem hàng trước khi thanh toán", d: "M3 8h17v15H3zM20 13h5l4 5v5h-9M3 13h10", wheels: true },
  { t: "1 đổi 1 trong 7 ngày", s: "Nếu lỗi nhà sản xuất · Bảo hành 12 tháng", d: "m16 3 11 4v9c0 7-11 13-11 13S5 23 5 16V7zM10 15l4 4 8-8" },
  { t: "Freeship toàn quốc", s: "Trao hàng tận tay", d: "m5 10 11-6 11 6v14l-11 6-11-6zM5 10l11 6 11-6M16 16v14M11 7l11 6" },
];

export function Promises() {
  return (
    <section className="promises" aria-label="Cam kết dịch vụ">
      <div className="wrap promises-grid">
        {ITEMS.map((i) => (
          <div key={i.t}>
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path d={i.d} />
              {i.wheels && (<><circle cx="8" cy="24" r="3" /><circle cx="24" cy="24" r="3" /></>)}
            </svg>
            <p><strong>{i.t}</strong><span>{i.s}</span></p>
          </div>
        ))}
      </div>
    </section>
  );
}
