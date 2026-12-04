import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import { GUIDES } from "@/data/guides";
import { INSURANCE_BY_YEAR, RATE_YEAR, pctText } from "@/data/insuranceRates";

const SALARY = [
  { href: "/salary/civil", title: "일반직 공무원 봉급표", desc: "9급~1급 호봉별 2026년 봉급표" },
  { href: "/salary/military", title: "군인 봉급표", desc: "병사 월급 · 부사관·장교 호봉표" },
  { href: "/salary/police", title: "경찰 봉급표", desc: "순경부터 경감까지" },
  { href: "/salary/fire", title: "소방 봉급표", desc: "소방사부터 소방경까지" },
  { href: "/salary/teacher", title: "교사 봉급표", desc: "유·초·중·고 교원 호봉표" },
] as const;

const CALC_GROUPS = [
  {
    title: "자영업자 도구",
    items: [
      { href: "/calc/business-breakeven", title: "손익분기·투자금 회수 계산기", desc: "매출·비용으로 사업성 진단" },
    ],
  },
  {
    title: "재테크 도구",
    items: [
      { href: "/calc/fire", title: "파이어족 계산기", desc: "조기 은퇴 가능 나이, 몬테카를로 성공확률" },
      { href: "/calc/pension-net", title: "공무원연금 예상수령액 계산기", desc: "실제 봉급표(1997~2026) 기반, 직군별 산식 반영" },
      { href: "/calc/national-pension", title: "국민연금 예상수령액 계산기", desc: "직장인·자영업자 대상, 조기·연기수급 반영" },
      { href: "/calc/national-pension-premium", title: "국민연금 지역가입자 보험료 계산기", desc: `자영업자·프리랜서 대상, ${RATE_YEAR}년 요율 ${pctText(INSURANCE_BY_YEAR[RATE_YEAR].pension)} 반영` },
      { href: "/calc/deposit", title: "적금·예금 이자 계산기", desc: "세후 만기 수령액" },
      { href: "/calc/income-rank", title: "내 연봉 상위 몇 %?", desc: "국세청 통계 기준 순위" },
      { href: "/calc/salary-compare", title: "대기업 평균연봉 비교", desc: "금감원 DART 공시 기준 실제 데이터" },
      { href: "/calc/savings-goal", title: "저축 목표 시뮬레이터", desc: "1억까지 걸리는 기간" },
      { href: "/calc/household-income", title: "가구소득 계산기", desc: "맞벌이 합산소득, 평균·중위소득 대비 위치" },
    ],
  },
  {
    title: "실수령액 계산",
    items: [
      { href: "/calc/civil-net", title: "공무원·경찰·소방 실수령액", desc: "직급·호봉 + 가족·근속·시간외 반영" },
      { href: "/calc/teacher-net", title: "교사 실수령액", desc: "교원 호봉 + 교직수당·담임수당 반영" },
      { href: "/calc/military-net", title: "군인 간부 실수령액", desc: "부사관·장교 계급·호봉 + 수당 선택" },
      { href: "/calc/worker-net", title: "직장인 연봉 실수령액", desc: "연봉별 비교 그래프 포함" },
    ],
  },
  {
    title: "수당·퇴직급여",
    items: [
      { href: "/calc/overtime-pay", title: "시간외수당 계산기", desc: "직급·계급별 초과근무 시간당 단가" },
      { href: "/calc/severance-pay", title: "퇴직수당 계산기", desc: "재직기간별 지급률(6.5~39%) 반영" },
      { href: "/calc/retirement-pay", title: "퇴직금 계산기", desc: "일반 근로자 대상, 평균임금 기준" },
      { href: "/calc/unemployment-benefit", title: "실업급여 계산기", desc: "소정급여일수·상하한액 반영" },
      { href: "/calc/parental-leave", title: "육아휴직급여 계산기", desc: "월별 상한액 + 6+6 부모육아휴직제 특례 반영" },
      { href: "/calc/maternity-leave", title: "출산전후휴가급여 계산기", desc: "기업규모별 지급구조, 다태아 특례 반영" },
      { href: "/calc/retirement-age", title: "정년퇴직일 계산기", desc: "교원(62세)·대학교원(65세)·일반직 공무원(60세) 반영" },
    ],
  },
  {
    title: "정책 적금·지원금",
    items: [
      { href: "/calc/youth-compare", title: "청년 정책 적금 비교", desc: "4개 상품 + 일반적금 한눈에 비교" },
      { href: "/calc/youth-save", title: "청년미래적금", desc: "정부기여금 포함 3년 만기액" },
      { href: "/calc/naeil-save", title: "청년내일저축계좌", desc: "정부지원 월 30만 포함" },
      { href: "/calc/leap-save", title: "청년도약계좌", desc: "기존 가입자 만기 계산" },
      { href: "/calc/soldier-save", title: "장병내일준비적금", desc: "정부 매칭 포함 전역 수령액" },
    ],
  },
] as const;

// 최신순으로 정렬해 상위 8개만 홈에 노출 (data/guides.ts에서 자동으로 가져옴 -> 새 가이드 추가해도 홈은 자동 반영됨)
const RECENT_GUIDES = [...GUIDES]
  .sort((a, b) => (a.date > b.date ? -1 : 1))
  .slice(0, 8);

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="space-y-3 pt-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#1B2A4A] break-keep sm:text-3xl">
          2026년 봉급표, 표만 보지 말고
          <br className="hidden sm:block" />{" "}
          <span className="text-[#2E4494]">실수령액까지 계산</span>하세요
        </h1>
        <p className="text-[#5B6478]">
          공무원·군인·경찰·소방·교사 봉급표와 4대보험·세금을 반영한 실수령액
          계산기, 정책 적금 계산기를 무료로 제공합니다.
        </p>
      </section>

      <Link
        href="/rates"
        className="block rounded-xl border border-[rgba(46,68,148,0.14)] bg-[rgba(46,68,148,0.06)] p-5 transition hover:shadow-md"
      >
        <p className="text-sm font-semibold text-[#2E4494]">📊 매일 갱신</p>
        <p className="mt-1 font-bold text-[#1B2A4A]">
          예금·적금 금리 비교 — 오늘 최고금리 보러 가기
        </p>
        <p className="mt-1 text-sm text-[#7A8296]">
          시중·저축·인터넷은행 정기예금·적금 최고금리를 매일 자동 갱신합니다.
        </p>
      </Link>

      {CALC_GROUPS.map((g, i) => (
        <section key={g.title} className="space-y-3">
          <h2 className="text-lg font-bold text-[#1B2A4A]">{g.title}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((c) => (
              <Card key={c.href} {...c} accent compact />
            ))}
          </div>
          {i === 0 && <AdSlot id="home-mid" />}
        </section>
      ))}

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#1B2A4A]">봉급표</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {SALARY.map((c) => (
            <Card key={c.href} {...c} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#1B2A4A]">가이드</h2>
          <Link href="/guide" className="text-sm font-medium text-[#2E4494] hover:underline">
            전체 보기 →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {RECENT_GUIDES.map((g) => (
            <Card key={g.slug} href={`/guide/${g.slug}`} title={g.title} desc={g.desc} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Card({
  href,
  title,
  desc,
  accent,
  compact,
}: {
  href: string;
  title: string;
  desc: string;
  accent?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-lg border transition hover:shadow-md ${
        compact ? "p-3.5" : "rounded-xl p-5"
      } ${
        accent ? "border-[rgba(46,68,148,0.14)] bg-[rgba(46,68,148,0.05)]" : "border-[rgba(46,68,148,0.14)] bg-white"
      }`}
    >
      <h3 className={`font-semibold text-[#1B2A4A] ${compact ? "text-sm leading-snug" : ""}`}>{title}</h3>
      <p className={`text-[#7A8296] ${compact ? "mt-1 text-xs leading-snug" : "mt-1 text-sm"}`}>{desc}</p>
    </Link>
  );
}
