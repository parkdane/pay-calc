import SalaryTable from "@/components/SalaryTable";
import SoldierTable from "@/components/SoldierTable";

// 봉급표 데이터(직종별 JSON) 하나를 표로 그린다. 당해 연도 표와 전년도 접기 섹션이 같이 쓴다.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function SalaryTables({ d }: { d: any }) {
  if (d.type === "military") {
    return (
      <div className="space-y-8">
        <SoldierTable title={d.soldier.title} rows={d.soldier.rows} />
        {d.officerTables.map(
          (t: {
            title: string;
            columns: string[];
            rows: { hobong: number; pay: (number | null)[] }[];
          }) => (
            <div key={t.title} className="space-y-2">
              <h3 className="font-semibold text-[#1B2A4A]">{t.title}</h3>
              <SalaryTable columns={t.columns} rows={t.rows} />
            </div>
          )
        )}
        {d.generalNote && <p className="text-sm text-[#7A8296]">· {d.generalNote}</p>}
      </div>
    );
  }
  return (
    <div className="space-y-8">
      <SalaryTable columns={d.columns} rows={d.rows} />
      {d.upper && (
        <div className="space-y-2">
          <h3 className="font-semibold text-[#1B2A4A]">{d.upper.title}</h3>
          <SalaryTable columns={d.upper.columns} rows={d.upper.rows} />
          <p className="text-xs leading-relaxed text-[#8B93A6]">{d.upper.note}</p>
        </div>
      )}
    </div>
  );
}
