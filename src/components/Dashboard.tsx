import { useMemo, useState } from "react";
import { Chart } from "react-google-charts";
import { transactions, type Transaction } from "../data/transactions";

const KRW = (n: number) => "₩" + n.toLocaleString("ko-KR");

type Filter = "all" | "income" | "expense";

export function Dashboard() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const totals = useMemo(() => {
    let income = 0,
      expense = 0;
    for (const t of transactions) {
      if (t.type === "income") income += t.amount;
      else expense += t.amount;
    }
    return { income, expense, balance: income - expense, count: transactions.length };
  }, []);

  const monthlyData = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();
    for (const t of transactions) {
      const key = t.date.slice(0, 7);
      const cur = map.get(key) ?? { income: 0, expense: 0 };
      if (t.type === "income") cur.income += t.amount;
      else cur.expense += t.amount;
      map.set(key, cur);
    }
    const sorted = [...map.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
    return [
      ["월", "수입", "지출"],
      ...sorted.map(([k, v]) => [k, v.income, v.expense]),
    ];
  }, []);

  const categoryData = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of transactions) {
      if (t.type !== "expense") continue;
      map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
    }
    return [["카테고리", "지출"], ...[...map.entries()]];
  }, []);

  const filtered: Transaction[] = useMemo(() => {
    return transactions.filter((t) => {
      if (filter !== "all" && t.type !== filter) return false;
      if (query && !`${t.description} ${t.category}`.toLowerCase().includes(query.toLowerCase()))
        return false;
      return true;
    });
  }, [filter, query]);

  return (
    <main className="main">
      <header className="topbar">
        <div>
          <h1>대시보드</h1>
          <div className="sub">
            <i className="fa-regular fa-calendar me-1" />
            오늘 기준 최근 4개월 거래 요약
          </div>
        </div>
        <button className="btn btn-primary">
          <i className="fa-solid fa-plus me-2" />
          거래 추가
        </button>
      </header>

      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <div className="icon income">
              <i className="fa-solid fa-arrow-trend-up" />
            </div>
            <div>
              <div className="label">총 수입</div>
              <div className="value">{KRW(totals.income)}</div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <div className="icon expense">
              <i className="fa-solid fa-arrow-trend-down" />
            </div>
            <div>
              <div className="label">총 지출</div>
              <div className="value">{KRW(totals.expense)}</div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <div className="icon balance">
              <i className="fa-solid fa-scale-balanced" />
            </div>
            <div>
              <div className="label">잔액</div>
              <div className="value">{KRW(totals.balance)}</div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <div className="icon count">
              <i className="fa-solid fa-list-check" />
            </div>
            <div>
              <div className="label">거래 건수</div>
              <div className="value">{totals.count}건</div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-xl-7">
          <div className="panel">
            <h2>
              <i className="fa-solid fa-chart-column me-2" style={{ color: "#4f46e5" }} />
              월별 수입 / 지출
            </h2>
            <Chart
              chartType="ColumnChart"
              width="100%"
              height="320px"
              data={monthlyData}
              options={{
                colors: ["#16a34a", "#dc2626"],
                legend: { position: "top", alignment: "end" },
                chartArea: { width: "85%", height: "75%" },
                backgroundColor: "transparent",
                bar: { groupWidth: "55%" },
                hAxis: { textStyle: { color: "#64748b" } },
                vAxis: { textStyle: { color: "#64748b" }, format: "short" },
              }}
            />
          </div>
        </div>
        <div className="col-12 col-xl-5">
          <div className="panel">
            <h2>
              <i className="fa-solid fa-chart-pie me-2" style={{ color: "#06b6d4" }} />
              카테고리별 지출
            </h2>
            <Chart
              chartType="PieChart"
              width="100%"
              height="320px"
              data={categoryData}
              options={{
                pieHole: 0.5,
                legend: { position: "right", textStyle: { color: "#0f172a" } },
                chartArea: { width: "90%", height: "85%" },
                backgroundColor: "transparent",
                colors: [
                  "#4f46e5",
                  "#06b6d4",
                  "#f59e0b",
                  "#16a34a",
                  "#dc2626",
                  "#8b5cf6",
                  "#ec4899",
                  "#10b981",
                  "#f97316",
                  "#0ea5e9",
                ],
              }}
            />
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="d-flex flex-wrap align-items-center justify-content-between mb-3 gap-2">
          <h2 className="mb-0">
            <i className="fa-solid fa-receipt me-2" style={{ color: "#4f46e5" }} />
            거래 내역
          </h2>
          <div className="d-flex gap-2 flex-wrap">
            <div className="input-group" style={{ width: 240 }}>
              <span className="input-group-text bg-white">
                <i className="fa-solid fa-magnifying-glass text-muted" />
              </span>
              <input
                className="form-control"
                placeholder="검색..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="filter-bar">
          {(["all", "income", "expense"] as Filter[]).map((f) => (
            <button
              key={f}
              className={`btn btn-sm ${filter === f ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "전체" : f === "income" ? "수입" : "지출"}
            </button>
          ))}
        </div>

        <div className="table-responsive">
          <table className="tx-table">
            <thead>
              <tr>
                <th>날짜</th>
                <th>카테고리</th>
                <th>내용</th>
                <th>결제</th>
                <th className="text-end">금액</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 30).map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>
                    <span className="tag">{t.category}</span>
                  </td>
                  <td>{t.description}</td>
                  <td>
                    <i
                      className={
                        t.method === "카드"
                          ? "fa-regular fa-credit-card me-1"
                          : t.method === "현금"
                            ? "fa-solid fa-money-bill-wave me-1"
                            : "fa-solid fa-building-columns me-1"
                      }
                    />
                    {t.method}
                  </td>
                  <td
                    className={`text-end ${
                      t.type === "income" ? "amount-income" : "amount-expense"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {KRW(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center text-muted py-4">검색 결과가 없습니다</div>
          )}
          {filtered.length > 30 && (
            <div className="text-center text-muted small mt-3">
              총 {filtered.length}건 중 30건 표시
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
