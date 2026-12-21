import Link from "next/link";

/* =====================================================
   Author and review date shown on the page.
===================================================== */
const AUTHOR_NAME = "Muhammad Shahbaz";
const LAST_REVIEWED = "21 December 2026";

const SLUG = "football-formations-explained";
const canonical = `https://apex-sports-frontend.vercel.app/articles/${SLUG}`;
const TITLE = "Football Formations Explained: 4-4-2, 4-3-3, 4-2-3-1 and 3-5-2";
const DESCRIPTION =
  "How to read a football formation, what the numbers mean, how the most common shapes work with pitch diagrams, and why a team’s formation changes during a match.";

export const metadata = {
  title: `${TITLE} | Apex Sports`,
  description: DESCRIPTION,
  alternates: { canonical },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonical,
    siteName: "Apex Sports",
    type: "article",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  author: { "@type": "Person", name: AUTHOR_NAME },
  publisher: { "@type": "Organization", name: "Apex Sports" },
  dateModified: "2026-12-21",
  mainEntityOfPage: canonical,
};

/* Each formation is listed from goalkeeper to attack. */
const formations = [
  {
    name: "4-4-2",
    rows: [1, 4, 4, 2],
    summary:
      "Two banks of four with two strikers. It is simple, balanced and easy to organise, which is why it was the default shape for decades.",
    strength: "Compact and easy to understand, with a clear strike partnership.",
    weakness: "Can be outnumbered in central midfield by a three-man midfield.",
  },
  {
    name: "4-3-3",
    rows: [1, 4, 3, 3],
    summary:
      "A back four, three central midfielders and a front three of two wide forwards and a centre-forward. It stretches the pitch and suits teams that want to press high.",
    strength: "Width in attack and a strong central midfield trio.",
    weakness: "Relies on the midfield and full-backs to cover the space behind the wide forwards.",
  },
  {
    name: "4-2-3-1",
    rows: [1, 4, 2, 3, 1],
    summary:
      "Two holding midfielders protect the defence, three attacking midfielders support a lone striker. It is a flexible shape that can look like a 4-4-1-1 or a 4-3-3 in play.",
    strength: "Defensive cover plus support behind the striker.",
    weakness: "The lone striker can be isolated if the attacking midfielders do not arrive in time.",
  },
  {
    name: "3-5-2",
    rows: [1, 3, 5, 2],
    summary:
      "Three centre-backs, five midfielders including two wing-backs, and two strikers. The wing-backs provide the width that a back three lacks.",
    strength: "Numbers in the centre and two strikers up front.",
    weakness: "Space behind the wing-backs if they are caught high up the pitch.",
  },
];

const roles = [
  ["Full-back", "A wide defender in a back four who defends the flank and often overlaps in attack."],
  ["Centre-back", "A central defender who marks the opposing strikers and wins aerial duels."],
  ["Wing-back", "A wide player in a back three or five who has to defend and attack the whole flank."],
  ["Holding midfielder", "A central midfielder who sits in front of the defence and breaks up attacks."],
  ["Attacking midfielder", "A creative player behind the striker, sometimes called the number 10."],
  ["Winger", "A wide attacker who stretches the defence and delivers crosses or cuts inside."],
  ["Striker", "The forward whose main job is to score, either alone or in a pair."],
];

const faqs = [
  [
    "Why does the goalkeeper not appear in the formation?",
    "The goalkeeper is always there, so the numbers only describe the ten outfield players. That is why the numbers in any formation add up to ten.",
  ],
  [
    "Do formations change during a match?",
    "Yes. Managers change shape with substitutions, tactical switches and when they are chasing or protecting a result. Teams also change shape within a single move, between defending and attacking.",
  ],
  [
    "Why do two websites list different formations for the same team?",
    "A formation is a description, not an official record. The same line-up can be described as 4-2-3-1 or 4-4-1-1, depending on how the writer reads the positions, and teams do not publish a formation in the official team sheet, only the eleven names.",
  ],
  [
    "Which formation is the best?",
    "None is. A formation only works if the players suit it and the manager’s plan fits it. Teams have won titles with every shape in this guide.",
  ],
  [
    "Does a back three mean a team is defensive?",
    "Not necessarily. A back three with wing-backs can be very attacking, because the wing-backs push high and the extra midfielders add numbers in attack.",
  ],
];

function FormationDiagram({ name, rows }) {
  const width = 200;
  const height = 260;
  const top = 38;
  const bottom = 228;
  const count = rows.length;

  const dots = rows.flatMap((n, i) => {
    const y = bottom - (i * (bottom - top)) / (count - 1);
    return Array.from({ length: n }, (_, j) => ({
      x: ((j + 1) * width) / (n + 1),
      y,
      key: `${i}-${j}`,
      keeper: i === 0,
    }));
  });

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Pitch diagram of a ${name} formation, goalkeeper at the bottom and attackers at the top`}
      className="mx-auto w-full max-w-[220px] rounded-lg"
    >
      <rect x="0" y="0" width={width} height={height} fill="#14532d" rx="8" />
      <g fill="none" stroke="#86efac" strokeOpacity="0.55" strokeWidth="1.2">
        <rect x="8" y="8" width={width - 16} height={height - 16} />
        <line x1="8" y1={height / 2} x2={width - 8} y2={height / 2} />
        <circle cx={width / 2} cy={height / 2} r="22" />
        <rect x="55" y="8" width="90" height="36" />
        <rect x="55" y={height - 44} width="90" height="36" />
      </g>
      {dots.map((d) => (
        <circle
          key={d.key}
          cx={d.x}
          cy={d.y}
          r="7"
          fill={d.keeper ? "#facc15" : "#f8fafc"}
          stroke="#052e16"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

function Table({ head, rows }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-slate-800">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-slate-900 text-slate-300">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-slate-800 align-top">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={`px-4 py-3 ${i === 0 ? "font-semibold text-white" : "text-slate-300"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FormationsGuide() {
  return (
    <main className="mx-auto max-w-[900px] px-5 py-10 text-white sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>
        <Link
          href="/articles"
          className="text-sm font-bold text-green-500 hover:text-green-400"
        >
          Back to Articles
        </Link>

        <header className="mb-8 mt-6">
          <h1 className="text-[clamp(30px,5vw,46px)] font-extrabold leading-tight">
            Football Formations Explained
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            A line-up like 4-3-3 or 3-5-2 describes how a team arranges its
            players on the pitch. This guide explains how to read the numbers,
            how the four most common shapes work, and why the formation printed
            before kick-off is only part of the story.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            By {AUTHOR_NAME}. Last reviewed {LAST_REVIEWED}.
          </p>
        </header>

        <section className="mb-9 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-extrabold text-white">The short version</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
            <li>Formation numbers are read from defence to attack and always add up to ten, because the goalkeeper is not counted.</li>
            <li>No formation is best. Each shape trades strength in one area for risk in another.</li>
            <li>The shape on the team sheet is a starting point. Teams change shape in and out of possession.</li>
          </ul>
        </section>

        <div className="space-y-10 text-[16px] leading-8 text-slate-300">
          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              How to read a formation
            </h2>
            <p>
              A football team has eleven players, and one of them is the
              goalkeeper. A formation describes the other ten, starting with
              the defenders and ending with the forwards. In a 4-3-3 there are
              four defenders, three midfielders and three forwards. In a
              4-2-3-1 the middle section is split into two groups, giving four
              defenders, two deeper midfielders, three attacking midfielders
              and one striker.
            </p>
            <p className="mt-4">
              The numbers are a shorthand for where players start, not a fixed
              map. They tell you how many players are in each band across the
              pitch, and say little about what those players actually do.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Four common formations
            </h2>
            <p>
              In each diagram below the goalkeeper is the yellow dot at the
              bottom and the attackers are at the top.
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {formations.map((f) => (
                <div
                  key={f.name}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
                >
                  <FormationDiagram name={f.name} rows={f.rows} />
                  <h3 className="mt-4 text-xl font-extrabold text-white">
                    {f.name}
                  </h3>
                  <p className="mt-2 text-sm leading-7">{f.summary}</p>
                  <p className="mt-3 text-sm leading-7">
                    <span className="font-semibold text-white">Strength: </span>
                    {f.strength}
                  </p>
                  <p className="mt-1 text-sm leading-7">
                    <span className="font-semibold text-white">Risk: </span>
                    {f.weakness}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6">
              Other shapes appear regularly, including the 3-4-3 and the 5-3-2.
              A back five can look defensive on paper, but when the wing-backs
              push forward the shape often becomes a back three with a wide
              attacking line.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Positions you will see in a formation
            </h2>
            <Table head={["Position", "What the player does"]} rows={roles} />
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Why the shape changes during a match
            </h2>
            <p>
              A team rarely stays in its starting shape. When defending, a 4-3-3
              may drop into two compact lines, and when attacking, a full-back
              may move into midfield so the team keeps numbers in the centre.
              Commentators often describe this as a team having one shape in
              possession and another out of possession.
            </p>
            <p className="mt-4">
              Managers also change formation during a match. A team that needs a
              goal may bring on an extra attacker and move to a back three, and a
              team protecting a lead may add a defender or a holding midfielder.
              When you read a match report, check whether the formation
              mentioned is the starting shape or the one used late on. You can
              see how substitutions work in our guide to{" "}
              <Link
                href="/articles/football-match-time-and-substitutions-explained"
                className="font-semibold text-green-500 underline"
              >
                match time and substitutions
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Reading a line-up before a match
            </h2>
            <p>
              Teams publish their starting eleven, and the competition
              publishes the team sheet. The sheet names players and squad
              numbers, but it does not state a formation. The formation you see
              in a preview or on a graphic is an interpretation by the
              broadcaster, a statistics provider or a journalist. That is why
              two sources can describe the same line-up differently, for
              example as a 4-2-3-1 and a 4-4-1-1.
            </p>
            <p className="mt-4">
              To use a formation well, look at the players’ names as well as
              the numbers. A winger who tucks into midfield and a full-back
              who overlaps change what the shape means. You can see the line-ups
              for any match on its page, starting from the current{" "}
              <Link href="/fixtures/epl" className="font-semibold text-green-500 underline">
                fixtures
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Frequently asked questions
            </h2>
            <div className="space-y-6">
              {faqs.map(([q, a]) => (
                <div key={q}>
                  <h3 className="font-bold text-white">{q}</h3>
                  <p className="mt-2">{a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            <h2 className="text-xl font-extrabold text-white">
              Sources and editorial method
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Formations are a tactical convention rather than something defined
              in the Laws of the Game. The Laws only require that each team
              has no more than eleven players, one of whom is the goalkeeper
              (Law 3). The descriptions here are general explanations of
              widely used shapes, and the pitch diagrams are simplified
              illustrations, not tracking data from a particular match.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-sm">
              <li>
                <a
                  href="https://www.theifab.com/laws/latest/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-green-500 underline"
                >
                  IFAB: Laws of the Game
                </a>
              </li>
            </ul>
          </section>
        </div>

        <nav className="mt-10 flex flex-wrap gap-4" aria-label="Related football pages">
          <Link href="/articles/football-restarts-and-offside-explained" className="font-semibold text-green-500 hover:text-green-400">
            Restarts and offside explained
          </Link>
          <Link href="/articles/how-to-read-football-match-statistics" className="font-semibold text-green-500 hover:text-green-400">
            How to read match statistics
          </Link>
          <Link href="/articles" className="font-semibold text-green-500 hover:text-green-400">
            All articles and guides
          </Link>
        </nav>
      </article>
    </main>
  );
}
