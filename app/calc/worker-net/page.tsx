import type { Metadata } from "next";
import WorkerNetCalc from "@/components/WorkerNetCalc";
import AdSlot from "@/components/AdSlot";
import Faq from "@/components/Faq";
import FaqJsonLd from "@/components/FaqJsonLd";
import SourceNote from "@/components/SourceNote";
import Link from "next/link";
import { INS, RATE_YEAR, pctText } from "@/data/insuranceRates";

const Y = RATE_YEAR;

export const metadata: Metadata = {
  title: `연봉 실수령액 계산기 (직장인, ${Y}년 기준)`,
  description:
    "연봉을 입력하면 4대보험과 소득세를 공제한 월 실수령액을 계산하고, 연봉별 실수령 비율을 그래프로 비교합니다.",
  openGraph: {
    title: `연봉 실수령액 계산기 (직장인, ${Y}년 기준)`,
    description: "연봉을 입력하면 4대보험과 소득세를 공제한 월 실수령액을 계산하고, 연봉별 실수령 비율을 그래프로 비교합니다.",
  },
};

const FAQ = [
  {
    q: "연봉 5,000만 원 실수령액은 얼마인가요?",
    a: `부양가족이 없는 경우 월 실수령액은 약 350만 원대입니다. 국민연금 ${pctText(INS.pensionWorker)}, 건강보험 ${pctText(INS.healthWorker)}, 장기요양·고용보험과 소득세를 공제한 금액이며, 부양가족이 있으면 소득세가 줄어 조금 더 받습니다.`,
  },
  {
    q: "연봉 9천만 원과 1억 원은 실수령 차이가 왜 얼마 안 나나요?",
    a: "소득세가 누진 구조이기 때문입니다. 연봉이 오를수록 추가되는 금액이 높은 세율 구간(24~35%)에 걸려서, 세전 1,000만 원 인상이 실수령으로는 600~700만 원대 인상에 그칩니다.",
  },
  {
    q: "왜 실제 급여명세서와 금액이 다른가요?",
    a: "회사마다 비과세 식대(월 20만 원 한도), 상여금 지급 방식, 연장수당 등이 달라 공제 기준 금액이 다르기 때문입니다. 이 계산기는 연봉 전액을 과세 대상으로 보는 보수적 추정입니다.",
  },
];

export default function Page() {
  return (
    <article className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-[#1B2A4A] sm:text-3xl">
          연봉 실수령액 계산기
        </h1>
        <p className="text-sm text-[#5B6478]">
          연봉을 입력하면 4대보험·소득세를 뺀 월 실수령액과, 연봉 구간별
          실수령 비율 비교 그래프를 보여드립니다.
        </p>
      </header>

      {/* 전역 max-w-4xl(896px) 제한을 벗어나 전체 폭 확보. 실제 표시 폭은 WorkerNetCalc.tsx의 max-w-[1280px]가 결정 */}
      <div className="mx-[calc(50%-50vw)] w-screen">
        <WorkerNetCalc />
      </div>

      <Link
        href="/calc/national-pension"
        className="block rounded-xl border border-[rgba(46,68,148,0.14)] bg-[rgba(46,68,148,0.03)] p-4 transition hover:shadow-md"
      >
        <p className="text-xs font-semibold text-[#2E4494]">은퇴 후가 궁금하다면</p>
        <p className="mt-0.5 font-bold text-[#1B2A4A]">내 국민연금 예상수령액 계산해보기 →</p>
      </Link>

      <Link
        href="/calc/retirement-pay"
        className="block rounded-xl border border-[rgba(46,68,148,0.14)] bg-[rgba(46,68,148,0.03)] p-4 transition hover:shadow-md"
      >
        <p className="text-xs font-semibold text-[#2E4494]">퇴사를 앞두고 있다면</p>
        <p className="mt-0.5 font-bold text-[#1B2A4A]">내 퇴직금 미리 계산해보기 →</p>
      </Link>

      <AdSlot id="calc-worker-net-result" />

      <section className="space-y-3 text-sm leading-relaxed text-[#5B6478]">
        <h2 className="text-xl font-bold text-[#1B2A4A]">계산 방식</h2>
        <p>
          월 세전 급여(연봉÷12)에서 국민연금({pctText(INS.pensionWorker)}, 기준소득월액 상한 적용),
          건강보험({pctText(INS.healthWorker)}), 장기요양보험(건강보험료의 {pctText(INS.ltcOfHealth)}),
          고용보험({pctText(INS.employmentWorker)})을 공제하고, 소득세는 국세청 근로소득 간이세액표의
          연환산 산출 방식으로 부양가족 인적공제까지 반영해 계산합니다.
        </p>
        <p>
          내 연봉이 전국에서 어느 위치인지 궁금하다면{" "}
          <Link href="/calc/income-rank" className="text-[#2E4494] underline">
            연봉 순위 계산기
          </Link>
          에서, 실수령액으로 목돈을 모으는 계획은{" "}
          <Link href="/calc/savings-goal" className="text-[#2E4494] underline">
            저축 목표 시뮬레이터
          </Link>
          에서 확인하세요. 육아휴직을 앞두고 있다면{" "}
          <Link href="/calc/parental-leave" className="text-[#2E4494] underline">
            육아휴직급여 계산기
          </Link>
          도 참고하세요.
        </p>
        <p>
          2027년 1월부터 국민연금·장기요양보험 공제가 얼마나 늘어나는지는{" "}
          <Link href="/guide/2027-changes" className="text-[#2E4494] underline">
            2027년 달라지는 월급 공제
          </Link>
          에 월급별로 정리했습니다.
        </p>
      </section>

      <SourceNote slug="worker-net" />

      <Faq items={FAQ} />
      <FaqJsonLd items={FAQ} />

      <AdSlot id="calc-worker-net-bottom" />
    </article>
  );
}
