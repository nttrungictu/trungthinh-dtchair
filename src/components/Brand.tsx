export function Brand({ label }: { label?: string }) {
  return (
    <a href="#top" className="brand" aria-label={label}>
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 48 48"><path d="M10 8v23h27M10 23h23l5 8M16 31l-5 10M33 31l5 10M17 9v10h15" /></svg>
      </span>
      <span>DT CHAIR<small>THẢNH THƠI MỖI NGÀY</small></span>
    </a>
  );
}
