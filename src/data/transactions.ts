export type Transaction = {
  id: number;
  date: string; // YYYY-MM-DD
  category: string;
  description: string;
  type: "income" | "expense";
  amount: number;
  method: "현금" | "카드" | "계좌이체";
};

const incomeCategories = ["급여", "보너스", "이자", "용돈", "부수입"];
const expenseCategories = [
  "식비",
  "교통",
  "쇼핑",
  "주거",
  "통신",
  "의료",
  "문화",
  "교육",
  "여행",
  "기타",
];
const descByCat: Record<string, string[]> = {
  급여: ["월급", "주급 정산", "프리랜서 입금"],
  보너스: ["분기 보너스", "성과급", "명절 상여"],
  이자: ["적금 이자", "예금 이자"],
  용돈: ["부모님 용돈", "친척 용돈"],
  부수입: ["중고 판매", "환급금", "리워드"],
  식비: ["스타벅스", "편의점", "점심 식사", "배달 주문", "마트 장보기"],
  교통: ["지하철 충전", "택시", "주유", "버스 카드"],
  쇼핑: ["쿠팡 주문", "의류 구매", "신발", "전자제품"],
  주거: ["월세", "관리비", "가구 구입"],
  통신: ["휴대폰 요금", "인터넷 요금"],
  의료: ["병원 진료", "약국", "건강검진"],
  문화: ["영화 관람", "넷플릭스", "도서 구입", "콘서트"],
  교육: ["온라인 강의", "학원비", "교재 구입"],
  여행: ["항공권", "숙박", "기념품"],
  기타: ["선물", "경조사비", "기부"],
};
const methods: Transaction["method"][] = ["현금", "카드", "계좌이체"];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function seedRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function generateTransactions(count: number): Transaction[] {
  const rand = seedRandom(42);
  const today = new Date(2026, 4, 7); // May 7, 2026
  const list: Transaction[] = [];
  for (let i = 0; i < count; i++) {
    const isIncome = rand() < 0.25;
    const cat = isIncome
      ? incomeCategories[Math.floor(rand() * incomeCategories.length)]
      : expenseCategories[Math.floor(rand() * expenseCategories.length)];
    const descList = descByCat[cat] ?? ["거래"];
    const desc = descList[Math.floor(rand() * descList.length)];
    const daysBack = Math.floor(rand() * 120); // last ~4 months
    const d = new Date(today);
    d.setDate(d.getDate() - daysBack);
    const amount = isIncome
      ? Math.floor(rand() * 2500000) + 100000
      : Math.floor(rand() * 90000) + 3000;
    list.push({
      id: i + 1,
      date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      category: cat,
      description: desc,
      type: isIncome ? "income" : "expense",
      amount,
      method: methods[Math.floor(rand() * methods.length)],
    });
  }
  return list.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const transactions: Transaction[] = generateTransactions(100);
