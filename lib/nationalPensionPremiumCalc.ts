// 국민연금 지역가입자 보험료 계산 로직
// 근거: 국민연금법 제3조·제88조, 보건복지부 고시(기준소득월액 상하한액), 국민연금공단(nps.or.kr)
// 2026.7.1~2027.6.30 기준소득월액: 하한 410,000원 / 상한 6,590,000원
// 보험료율: 2026년 9.5% → 매년 0.5%p 인상(2033년 13%). 연도별 값은 data/insuranceRates.ts

import { INSURANCE_BY_YEAR, RATE_YEAR, type InsuranceYear } from "@/data/insuranceRates";

export const LOWER_INCOME_LIMIT = 410_000;
export const UPPER_INCOME_LIMIT = 6_590_000;
/** 현재 빌드 연도의 보험료율 */
export const RATE = INSURANCE_BY_YEAR[RATE_YEAR].pension;

// 저소득 지역가입자 보험료 지원제도 기준(참고용 안내에만 사용, 계산에는 반영하지 않음)
export const LOW_INCOME_SUPPORT_THRESHOLD = 800_000; // 기준소득월액 80만원 미만
// 2026년 지원액: 보험료의 50%, 월 최대 37,950원. 2025년까지는 기준 103만 원·최대 46,350원(9%)
// 연도별 월 최대액은 data/insuranceRates.ts(npSupportMax). 확인되지 않은 해는 null → 금액 안내 생략
export const LOW_INCOME_SUPPORT_MAX = INSURANCE_BY_YEAR[RATE_YEAR].npSupportMax;

export function calcNationalPensionPremium(monthlyIncome: number, year: InsuranceYear = RATE_YEAR) {
  const rate = INSURANCE_BY_YEAR[year].pension;
  const standardIncome = Math.min(Math.max(monthlyIncome, LOWER_INCOME_LIMIT), UPPER_INCOME_LIMIT);
  const premium = Math.round(standardIncome * rate);
  const employeeShareIfWorkplace = Math.round(premium / 2); // 직장가입자였다면 본인부담분(회사와 절반씩)
  const capApplied = monthlyIncome > UPPER_INCOME_LIMIT;
  const floorApplied = monthlyIncome > 0 && monthlyIncome < LOWER_INCOME_LIMIT;
  const lowIncomeSupportEligible = standardIncome < LOW_INCOME_SUPPORT_THRESHOLD;

  return {
    standardIncome,
    premium,
    employeeShareIfWorkplace,
    capApplied,
    floorApplied,
    lowIncomeSupportEligible,
  };
}
