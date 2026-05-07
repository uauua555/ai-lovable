import { createFileRoute } from "@tanstack/react-router";
import { Sidebar } from "../components/Sidebar";
import { Dashboard } from "../components/Dashboard";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "MyLedger - 가계부 대시보드" },
      {
        name: "description",
        content: "월별 수입·지출, 카테고리별 분석과 100건의 거래내역을 한눈에.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="app-shell">
      <Sidebar />
      <Dashboard />
    </div>
  );
}
