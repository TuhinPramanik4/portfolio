import { DATA } from "@/data/resume";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ContributionsResponse = {
  total: Record<string, number>;
  contributions: ContributionDay[];
};

// Monochrome heatmap scale that reads well in both themes while staying on-brand.
const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-muted",
  1: "bg-emerald-200 dark:bg-emerald-900",
  2: "bg-emerald-300 dark:bg-emerald-700",
  3: "bg-emerald-500 dark:bg-emerald-600",
  4: "bg-emerald-600 dark:bg-emerald-400",
};

async function getContributions(
  username: string
): Promise<ContributionsResponse | null> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) return null;
    return (await res.json()) as ContributionsResponse;
  } catch {
    return null;
  }
}

// Group the flat day list into week columns (each column = Sun..Sat).
function buildWeeks(contributions: ContributionDay[]): (ContributionDay | null)[][] {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = new Array(7).fill(null);
  for (const day of contributions) {
    const dow = new Date(day.date).getUTCDay(); // 0 = Sunday
    week[dow] = day;
    if (dow === 6) {
      weeks.push(week);
      week = new Array(7).fill(null);
    }
  }
  if (week.some((d) => d !== null)) weeks.push(week);
  return weeks;
}

export default async function GithubContributions() {
  const username = DATA.githubUsername;
  const data = await getContributions(username);
  const profileUrl = `https://github.com/${username}`;

  if (!data || data.contributions.length === 0) {
    return (
      <div className="border rounded-xl p-6 text-sm text-muted-foreground">
        Couldn&apos;t load contributions right now.{" "}
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline underline-offset-4"
        >
          View them on GitHub
        </a>
        .
      </div>
    );
  }

  const weeks = buildWeeks(data.contributions);
  const total = data.contributions.reduce((sum, d) => sum + d.count, 0);

  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block border rounded-xl p-4 sm:p-6 hover:bg-muted/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="text-sm font-medium text-foreground">
          {total.toLocaleString()} contributions in the last year
        </span>
        <span className="text-xs text-muted-foreground">@{username}</span>
      </div>
      <div className="overflow-x-auto pb-1">
        <div className="flex gap-[3px] w-max">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day, di) => (
                <div
                  key={di}
                  title={
                    day
                      ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`
                      : undefined
                  }
                  className={`size-[11px] rounded-[2px] ${
                    day ? LEVEL_CLASSES[day.level] : "bg-transparent"
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5 mt-3 text-xs text-muted-foreground">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((lvl) => (
          <span key={lvl} className={`size-[11px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`} />
        ))}
        <span>More</span>
      </div>
    </a>
  );
}
