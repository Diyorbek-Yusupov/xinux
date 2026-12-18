import type { ReleaseType, ReleaseSchedule } from "@/data/releases";
import LocaleAnchor from "@/components/LocaleAnchor";

const typeLabel: Record<ReleaseType, string> = {
  stable: "Stabil",
  unstable: "Nostabil",
  eol: "Eskirgan",
  dev: "Rivojlanmoqda",
};

const th = "border-b border-(--line) px-6 py-3.5 font-normal";
const td = "border-b border-(--line) px-6 py-4";

export default function ReleaseTable({
  releaseSchedules,
}: {
  releaseSchedules: ReleaseSchedule[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-155 border-collapse text-[15px]">
        <thead>
          <tr className="text-left font-mono text-[12.5px] text-(--subtle)">
            <th scope="col" className={`${th} sm:pl-10`}>
              Versiya
            </th>
            <th scope="col" className={th}>
              Turi
            </th>
            <th scope="col" className={th}>
              Sana
            </th>
            <th scope="col" className={`${th} sm:pr-10`}>
              Mas'ul
            </th>
          </tr>
        </thead>
        <tbody>
          {releaseSchedules.map((rs) => (
            <tr key={`${rs.version}-${rs.type}`}>
              <td className={`${td} font-medium sm:pl-10`}>{rs.version}</td>
              <td className={td}>
                <span
                  className={`rounded-full border border-(--line) bg-(--chip) px-2 py-0.5 font-mono text-[12.5px] ${
                    rs.type === "stable" ? "text-(--fg)" : "text-(--muted)"
                  }`}
                >
                  {typeLabel[rs.type]}
                </span>
              </td>
              <td className={`${td} text-(--muted)`}>{rs.date}</td>
              <td className={`${td} font-mono text-[13.5px] sm:pr-10`}>
                {rs.maintainer ? (
                  <LocaleAnchor
                    href={`https://github.com/${rs.maintainer}`}
                    className="text-(--accent) hover:underline"
                  >
                    @{rs.maintainer}
                  </LocaleAnchor>
                ) : (
                  "—"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
