import type { Metadata } from "next";
import SalaryTables from "@/components/SalaryTables";
import AdSlot from "@/components/AdSlot";
import Faq from "@/components/Faq";
import FaqJsonLd from "@/components/FaqJsonLd";
import CalcCta from "@/components/CalcCta";
import SalaryInsights from "@/components/SalaryInsights";
import Link from "next/link";
import RelatedCalcs from "@/components/RelatedCalcs";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

import { civil, military, police, fire, teacher, SALARY_YEAR, NEXT_YEAR_PLAN, PREV_SALARY } from "@/data/salary";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DATA: Record<string, any> = { civil, military, police, fire, teacher };
type Slug = keyof typeof DATA;

// 각 slug를 연금 계산기의 직군 옵션과 매핑 (경찰·소방은 계산기에서 하나로 통합되어 있음)
const PENSION_OCC: Record<string, string> = {
  civil: "civil",
  military: "military",
  police: "police_fire",
  fire: "police_fire",
  teacher: "teacher",
};

// 배너 문구는 실제 검색어(경찰연금, 소방공무원연금, 교사 은퇴 등)에 맞춰 자연스럽게 표현
const PENSION_LABEL: Record<string, string> = {
  civil: "공무원연금",
  military: "군인연금",
  police: "경찰연금",
  fire: "소방공무원연금",
  teacher: "교사 은퇴 후 연금",
};

// 검색 결과 설명문(스니펫): 페이지마다 실제 봉급 숫자를 넣어 차별화 (값은 데이터 파일에서 직접 읽음)
const wonShort = (n: number) => `${n.toLocaleString("ko-KR")}원`;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function payAt(d: any, hobong: number, col: number): number | null {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return d.rows?.find((r: any) => r.hobong === hobong)?.pay?.[col] ?? null;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function snippet(slug: string, d: any): string {
  if (d.type === "military") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const soldier = (rank: string) => d.soldier.rows.find((r: any) => r.rank === rank)?.pay;
    const nco = d.officerTables[0];
    const officer = d.officerTables[1];
    return `${d.year}년 군인 봉급: 병장 ${wonShort(soldier("병장"))}·상병 ${wonShort(soldier("상병"))}, 하사 1호봉 ${wonShort(nco.rows[0].pay[0])}, 소위 1호봉 ${wonShort(officer.rows[0].pay[0])}. 부사관·장교 계급·호봉별 전체 표와 실수령액 계산기.`;
  }
  if (slug === "teacher") {
    return `${d.year}년 교원 봉급표(국공립 유치원·초·중·고 공통 국가호봉): 초임 9호봉 ${wonShort(payAt(d, 9, 0)!)}, 20호봉 ${wonShort(payAt(d, 20, 0)!)}, 40호봉 ${wonShort(payAt(d, 40, 0)!)}. 1~40호봉 전체 표와 교직·담임수당 포함 실수령액 계산기.`;
  }
  const first = d.columns[0];
  const second = slug === "civil" ? 2 : 3; // 일반직은 7급, 경찰·소방은 경위·소방위
  return `${d.year}년 ${d.title} 봉급표: ${first} 1호봉 ${wonShort(payAt(d, 1, 0)!)}, ${first} 10호봉 ${wonShort(payAt(d, 10, 0)!)}, ${d.columns[second]} 1호봉 ${wonShort(payAt(d, 1, second)!)}. 공무원보수규정 원문 기준 계급·호봉별 전체 표와 실수령액 계산기.`;
}

// 경정·소방령 이상 상위 계급 FAQ (금액은 upper 데이터에서 생성)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function upperFaq(d: any): { q: string; a: string }[] {
  if (!d.upper) return [];
  const u = d.upper;
  const maxH = (i: number) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Math.max(...u.rows.filter((r: any) => r.pay[i] !== null).map((r: any) => r.hobong));
  const at = (h: number, i: number) => wonShort(payAt(u, h, i)!);
  const list = u.columns
    .map((c: string, i: number) => `${c} 1호봉 ${at(1, i)}(최고 ${maxH(i)}호봉 ${at(maxH(i), i)})`)
    .join(", ");
  return [
    {
      q: `${u.columns[0]}·${u.columns[1]} 봉급은 얼마인가요?`,
      a: `${d.year}년 기준 ${list}입니다. 기본급만의 금액이며, 실제 월급에는 수당이 더해지고 세금·기여금이 공제됩니다.`,
    },
  ];
}

// 봉급표 아래 "함께 많이 쓰는 계산기" (표 위 CTA에 이미 있는 계산기는 제외)
const RELATED: Record<string, { title: string; hrefs: string[] }> = {
  civil: { title: "공무원이 함께 많이 쓰는 계산기", hrefs: ["/calc/overtime-pay", "/calc/retirement-age", "/calc/severance-pay"] },
  police: { title: "경찰공무원이 함께 많이 쓰는 계산기", hrefs: ["/calc/overtime-pay", "/calc/severance-pay", "/calc/retirement-age"] },
  fire: { title: "소방공무원이 함께 많이 쓰는 계산기", hrefs: ["/calc/overtime-pay", "/calc/severance-pay", "/calc/retirement-age"] },
  teacher: { title: "교사가 함께 많이 쓰는 계산기", hrefs: ["/calc/teacher-net", "/calc/retirement-age", "/calc/severance-pay"] },
  military: { title: "군인이 함께 많이 쓰는 계산기", hrefs: ["/calc/severance-pay", "/calc/youth-save", "/calc/savings-goal"] },
};

// 다음 해 봉급표 안내: 다음 해 인상 계획이 있고(NEXT_YEAR_PLAN) 아직 그해 봉급표로 교체 전일 때만 표시.
// 새해 봉급표로 교체해 SALARY_YEAR가 바뀌면 자동으로 사라진다.
const SHOW_NEXT_YEAR_NOTICE = NEXT_YEAR_PLAN.year === SALARY_YEAR + 1;

// 전년도 표가 있으면 제목에 함께 표시(예: "2027년 일반직 공무원 봉급표·호봉표 (2026년 표 포함)")
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function pageTitle(slug: string, d: any): string {
  const prev = PREV_SALARY?.[slug];
  return `${d.year}년 ${d.title} 봉급표·호봉표${prev ? ` (${prev.year}년 표 포함)` : ""}`;
}

export function generateStaticParams() {
  return Object.keys(DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = DATA[slug as Slug];
  const title = pageTitle(slug, d);
  return {
    title,
    description: snippet(slug, d),
  openGraph: {
    title,
    description: snippet(slug, d),
  },
};
}

export default async function SalaryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = DATA[slug as Slug];
  const prev = PREV_SALARY?.[slug] ?? null;
  const faqItems = [...d.faq, ...upperFaq(d)];
  const isMilitary = d.type === "military";
  const pensionOcc = PENSION_OCC[slug] ?? "civil";
  const pensionLabel = PENSION_LABEL[slug] ?? "공무원연금";

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-[#1B2A4A] sm:text-3xl">
          {d.year}년 {d.title} 봉급표
        </h1>
        <ul className="space-y-1 text-sm text-[#5B6478]">
          {d.summary.map((s: string) => (
            <li key={s}>· {s}</li>
          ))}
        </ul>
        <p className="text-xs text-[#8B93A6]">
          출처: {d.source} · 최종 갱신 {d.updatedAt}
        </p>
      </header>
      {SHOW_NEXT_YEAR_NOTICE && (
        <p className="rounded-xl bg-[rgba(46,68,148,0.04)] p-3 text-xs leading-relaxed text-[#5B6478]">
          <b className="text-[#1B2A4A]">{NEXT_YEAR_PLAN.year}년 봉급표는?</b>{" "}
          {isMilitary ? (
            <>
              {NEXT_YEAR_PLAN.militaryBasis} 평균 {NEXT_YEAR_PLAN.avgRaisePct}% 인상(하사·소위 등 초급간부 기본급은 최대{" "}
              {NEXT_YEAR_PLAN.militaryJuniorMaxPct}%)이 반영됐습니다. 계급·호봉별 금액은 군인보수법 시행령 개정으로 확정되며,
              공개되는 대로 이 페이지에 반영합니다.
            </>
          ) : (
            <>
              {NEXT_YEAR_PLAN.basis} 평균 {NEXT_YEAR_PLAN.avgRaisePct}% 인상이 확정됐습니다(7~9급 상당 1호봉은{" "}
              {NEXT_YEAR_PLAN.juniorRaisePct}%). 호봉별 금액은 개정 규정이 공포되면 공개되며, 공개되는 대로 이 페이지에 반영합니다.
            </>
          )}{" "}
          그 전까지는 {SALARY_YEAR}년 확정 봉급표입니다.
          </p>
      )}

      {/* 계산기 CTA (표 위) */}
      {isMilitary ? (
        <div className="space-y-3">
          <div className="rounded-xl border border-[rgba(46,68,148,0.14)] bg-white p-4 text-sm text-[#5B6478]">
            병사 봉급은 비과세로 아래 표 금액이 그대로 지급됩니다. 아래
            계산기는 직업군인(부사관·장교) 실수령액용입니다.
          </div>
          <CalcCta
            href="/calc/soldier-save"
            label="장병내일준비적금 수령액 계산하기"
          />
          <CalcCta
            href="/calc/military-net"
            label="군인 간부 실수령액 계산하기"
          />
        </div>
      ) : (
        <CalcCta />
      )}

      {/* 예상연금 계산기 배너 (직군별 딥링크, 소방은 경찰과 계산기가 통합되어 있어 branch로 계급명 표시만 분리) */}
      <Link
        href={`/calc/pension-net?occ=${pensionOcc}${slug === "fire" ? "&branch=fire" : ""}`}
        className="block rounded-xl border-2 border-[#2E4494] bg-[rgba(46,68,148,0.06)] p-5 text-center transition hover:bg-[rgba(46,68,148,0.10)] hover:shadow-md"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-[#2E4494]">퇴직 후가 궁금하다면</p>
        <p className="mt-1 text-lg font-bold text-[#1B2A4A]">
          내 {pensionLabel} 예상수령액 계산해보기 →
        </p>
        <p className="mt-1 text-xs text-[#7A8296]">
          1997~2026년 실제 봉급표 기반, 임용일·호봉만 입력하면 바로 확인
        </p>
      </Link>

      {/* 광고 (CTA와 표 사이) */}
      <AdSlot id={`salary-${slug}-top`} />

      {/* 군인: 병사 고정급 + 간부 호봉표 / 그 외: 단일 표 */}
      <SalaryTables d={d} />

      {/* 전년도 봉급표(접기): 새해 봉급표로 교체한 뒤에도 "26년 ○○ 봉급표" 검색 유입을 위해 같은 주소에 남긴다 */}
      {prev && (
        <details className="rounded-xl border border-[rgba(46,68,148,0.14)] bg-white p-4">
          <summary className="cursor-pointer font-semibold text-[#1B2A4A]">
            {prev.year}년 {prev.title} 봉급표 보기
          </summary>
          <div className="mt-4 space-y-3">
            <p className="text-xs text-[#8B93A6]">
              {prev.year}년 1~12월 적용 · 출처: {prev.source}
            </p>
            <SalaryTables d={prev} />
          </div>
        </details>
      )}

      {RELATED[slug] && <RelatedCalcs title={RELATED[slug].title} hrefs={RELATED[slug].hrefs} />}

      <section className="space-y-3 text-[#5B6478]">
        <h2 className="text-xl font-bold text-[#1B2A4A]">봉급표 보는 법</h2>
        <p>
          위 표의 금액은 기본급(봉급)이며, 실제 월급에는 정액급식비·직급보조비
          등 수당이 더해지고 연금 기여금·건강보험·소득세가 공제됩니다. 따라서
          통장에 들어오는 금액은 표의 금액과 다릅니다. 정확한 세후 금액은
          실수령액 계산기에서 확인할 수 있습니다.
        </p>
      </section>

      <section className="space-y-3 text-[#5B6478]">
        <h2 className="text-xl font-bold text-[#1B2A4A]">호봉은 어떻게 오르나요</h2>
        <p>
          정기승급은 매년 1회, 근무 1년마다 1호봉씩 오르는 것이 원칙입니다.
          휴직·직위해제·정직 등 승급 제한 사유가 있으면 그 기간만큼 승급이
          늦어질 수 있습니다. 임용 전 경력(군 복무, 관련 자격증 소지 경력,
          유사 직무의 민간 경력 등)이 인정되면 초임 호봉이 1호봉보다 높게
          책정되는 경우가 많습니다.
          {isMilitary &&
            " 다만 병사는 호봉이 아니라 계급(이병·일병·상병·병장)에 따라 봉급이 고정되며, 호봉 승급 개념은 부사관·장교 등 간부에게만 적용됩니다."}{" "}
          정확한 초임 호봉과 경력 환산율은 소속 기관 인사부서에서 최종
          확정합니다.
        </p>
        <p>
          <Link
            href="/guide/2026-pay-changes"
            className="text-[#2E4494] underline"
          >
            2026년 보수 변경사항 총정리
          </Link>
          에서 인상률과 수당 변경 내용을 자세히 확인할 수 있습니다.
        </p>
      </section>

      <SalaryInsights slug={slug} />

      <Faq items={faqItems} />
      <FaqJsonLd items={faqItems} />
      <BreadcrumbJsonLd
        items={[
          { name: "봉급표", path: "/salary" },
          { name: `${d.year}년 ${d.title} 봉급표`, path: `/salary/${slug}` },
        ]}
      />

      {/* 하단 광고 */}
      <AdSlot id={`salary-${slug}-bottom`} />
    </article>
  );
}
