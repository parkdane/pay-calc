// 직장인 연봉 → 월 실수령액 (근로자 본인부담 기준)
// WorkerNetCalc(직장인 실수령액 계산기)와 다른 페이지의 예시표가 같은 계산을 쓰도록 분리
// 요율은 data/insuranceRates.ts에서 연도별로 관리(기본값: 현재 빌드 연도)
import { monthlyIncomeTax } from "@/lib/incomeTax";
import { INSURANCE_BY_YEAR, RATE_YEAR, pctText, type InsuranceYear } from "@/data/insuranceRates";

export const PENSION_BASE_MAX = 6590000; // 국민연금 기준소득월액 상한(2026.7~2027.6)

export function calcWorkerNet(annualGross: number, dependents: number, year: InsuranceYear = RATE_YEAR) {
  const R = INSURANCE_BY_YEAR[year];
  const monthlyGross = annualGross / 12;
  const pension = Math.min(monthlyGross, PENSION_BASE_MAX) * R.pensionWorker;
  const health = monthlyGross * R.healthWorker;
  const ltc = health * R.ltcOfHealth;
  const employment = monthlyGross * R.employmentWorker;
  const incomeTax = monthlyIncomeTax(monthlyGross, pension, dependents);
  const localTax = Math.floor(incomeTax * 0.1);
  const totalDeduction = pension + health + ltc + employment + incomeTax + localTax;
  const net = monthlyGross - totalDeduction;
  return {
    monthlyGross,
    deductions: [
      { label: `국민연금 (${pctText(R.pensionWorker)})`, value: pension },
      { label: `건강보험 (${pctText(R.healthWorker)})`, value: health },
      { label: "장기요양보험", value: ltc },
      { label: `고용보험 (${pctText(R.employmentWorker)})`, value: employment },
      { label: "소득세", value: incomeTax },
      { label: "지방소득세", value: localTax },
    ],
    totalDeduction,
    net,
    annualNet: net * 12,
    netRate: net / monthlyGross,
  };
}
