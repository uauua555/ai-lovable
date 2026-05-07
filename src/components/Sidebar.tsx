export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="logo">
          <i className="fa-solid fa-wallet" />
        </span>
        <span>MyLedger</span>
      </div>
      <nav>
        <a className="nav-link active" href="#">
          <i className="fa-solid fa-gauge-high" />
          <span>대시보드</span>
        </a>
        <a className="nav-link" href="#">
          <i className="fa-solid fa-receipt" />
          <span>거래내역</span>
        </a>
        <a className="nav-link" href="#">
          <i className="fa-solid fa-chart-pie" />
          <span>통계</span>
        </a>
        <a className="nav-link" href="#">
          <i className="fa-solid fa-tags" />
          <span>카테고리</span>
        </a>
        <a className="nav-link" href="#">
          <i className="fa-solid fa-gear" />
          <span>설정</span>
        </a>
      </nav>
    </aside>
  );
}
