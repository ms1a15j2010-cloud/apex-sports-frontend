import Link from "next/link";

/* =====================================================
   Author and review date shown on the page.
   Update LAST_REVIEWED whenever you re-check the sources.
===================================================== */
const AUTHOR_NAME = "Muhammad Shahbaz";
const LAST_REVIEWED = "21 December 2026";

const SLUG = "football-clean-sheets-hat-tricks-and-fixtures-explained";
const canonical = `https://apex-sports-frontend.vercel.app/articles/${SLUG}`;
const TITLE =
  "Football Clean Sheets, Hat-Tricks and Fixtures Explained";
const DESCRIPTION =
  "What a clean sheet, a hat-trick and a fixture mean in football, what counts and what does not, why statistics providers can disagree, and how to read a fixture list.";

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

const terms = [
  ["Clean sheet", "A team finishes a match without conceding a goal", "A 0-0 draw, a 2-0 win"],
  ["Hat-trick", "One player scores three goals in the same match", "Three goals by one striker in a 4-1 win"],
  ["Fixture", "A match that has been scheduled between two teams", "Arsenal v Everton, Saturday, 15:00"],
];

const whatCounts = [
  ["An own goal", "Counts against the team that scored it, so the opponents are credited with the goal. It does not count towards a player’s hat-trick."],
  ["A goal in extra time", "Counts. Goals in extra time count towards the match score and towards a player’s hat-trick."],
  ["A penalty shoot-out kick", "Does not count. Shoot-out goals are not part of the match score or a player’s goal total."],
  ["A disallowed goal", "Does not count. A goal ruled out for offside or a foul is not added to any total."],
  ["A penalty kick scored in play", "Counts as a goal for the scorer, so it counts towards a hat-trick."],
];

const faqs = [
  [
    "Does a clean sheet belong to the goalkeeper or the team?",
    "It is a team result, because the whole team keeps the opponents from scoring. Statistics providers often also credit it to the goalkeeper, and some only do so if the goalkeeper played a minimum number of minutes, so goalkeeper totals can differ between sources.",
  ],
  [
    "Is a 0-0 draw a clean sheet for both teams?",
    "Yes. Neither team conceded, so both finish with a clean sheet.",
  ],
  [
    "Do goals in different halves count towards a hat-trick?",
    "Yes. A hat-trick only needs three goals in the same match, whether they come in one half or across the match and extra time.",
  ],
  [
    "What are a perfect hat-trick and a natural hat-trick?",
    "These are informal terms rather than anything in the Laws. A perfect hat-trick is usually described as one goal with each foot and one header. A natural hat-trick is three consecutive goals by one player without any other goal in between.",
  ],
  [
    "Why can a fixture time change?",
    "Dates and kick-off times are published in advance but can be moved for television, cup commitments, weather or safety. A match that is moved is a rearranged fixture, and one that cannot be played on the day is postponed.",
  ],
  [
    "What does the first team in a fixture mean?",
    "In most listings the first team named is the home side and the second is the away side, though competition formats and neutral venues can differ, so check the match details.",
  ],
];

function Table({ head, rows }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-slate-800">
      <table className="w-full min-w-[560px] text-left text-sm">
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

export default function CleanSheetsHatTricksFixturesGuide() {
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
            Football Clean Sheets, Hat-Tricks and Fixtures Explained
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Three words turn up in almost every football report: clean sheet,
            hat-trick and fixture. This guide explains what each one means, what
            counts towards it, and why two websites can sometimes show different
            totals for the same player or goalkeeper.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            By {AUTHOR_NAME}. Last reviewed {LAST_REVIEWED}.
          </p>
        </header>

        <section className="mb-9 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-extrabold text-white">The short version</h2>
          <Table head={["Term", "Meaning", "Example"]} rows={terms} />
        </section>

        <div className="space-y-10 text-[16px] leading-8 text-slate-300">
          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Clean sheets
            </h2>
            <p>
              A team keeps a clean sheet when it finishes a match without
              conceding a goal. The phrase is a team result, so a 0-0 draw gives
              both sides a clean sheet, and so does a 3-0 win for the winners.
              It is not an official award in the Laws of the Game. It is a
              convention used by supporters, commentators and statistics
              providers.
            </p>
            <p className="mt-4">
              Because it depends on goals conceded, an own goal by your own
              team ends a clean sheet, since it still counts as a goal against
              you. A goal in extra time does the same. A goal that is
              disallowed, for example for offside, does not.
            </p>
            <p className="mt-4">
              Clean sheets are often credited to the goalkeeper as well. Here,
              providers can differ. Some count it only if the goalkeeper played
              the whole match or a minimum number of minutes, and others give
              it to every goalkeeper who was on the pitch when no goal was
              conceded. If you compare goalkeeper tables from two sources and
              the numbers differ by one or two, that is usually the reason.
            </p>
            <p className="mt-4">
              A clean sheet says something useful about defending, but it is not
              the whole story. A team can keep one through good organisation or
              because the opponents missed chances. To weigh it properly, read
              it beside shots faced and expected goals, as we explain in our
              guide to{" "}
              <Link
                href="/articles/how-to-read-football-match-statistics"
                className="font-semibold text-green-500 underline"
              >
                reading match statistics
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Hat-tricks
            </h2>
            <p>
              A hat-trick is three goals scored by the same player in a single
              match. The word comes from cricket, where it was first used for
              taking three wickets in a row, and it was later borrowed by other
              sports. In football the three goals do not have to be consecutive
              and can come at any point in the match, including extra time.
            </p>
            <p className="mt-4">
              Two informal variations are common in reports. A perfect hat-trick
              is usually described as one goal with the left foot, one with the
              right foot and one header. A natural hat-trick is three
              consecutive goals by one player, with no other goal scored by
              anyone in between. These are descriptions rather than official
              categories.
            </p>
            <p className="mt-4">What counts towards a goal total is simple, but it surprises people:</p>
            <Table head={["Situation", "Does it count?"]} rows={whatCounts} />
            <p className="mt-4">
              The definition of a goal itself comes from the Laws of the Game: the
              whole of the ball must pass over the goal line, between the
              posts and under the crossbar, without an offence by the scoring
              team. Competitions decide who is credited when a goal is
              deflected, and the credited scorer can occasionally change after
              the match if the competition reviews it.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Fixtures
            </h2>
            <p>
              A fixture is a match that has been scheduled between two teams. A
              fixture list is the full programme of matches for a competition,
              and it is usually published before the season starts. For a
              single team, fixtures are split into home and away. In most
              listings the first team named plays at home.
            </p>
            <p className="mt-4">
              Fixtures are not always final. Dates and kick-off times can be
              moved for television coverage, cup commitments, weather or safety
              reasons. A match moved to a new date is rearranged, one that
              cannot be played on the day is postponed, and one that starts but
              cannot be finished is abandoned. Competition rules decide whether
              an abandoned match is replayed or resumed.
            </p>
            <p className="mt-4">
              Kick-off times are normally shown in the local time of the
              venue, so when you follow a match from another country you need to
              convert it. Our guide to{" "}
              <Link
                href="/articles/how-to-read-football-fixtures-and-match-results"
                className="font-semibold text-green-500 underline"
              >
                reading fixtures and match results
              </Link>{" "}
              explains the other details shown in a listing, and you can browse
              the current{" "}
              <Link href="/fixtures/epl" className="font-semibold text-green-500 underline">
                Premier League fixtures
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Three worked examples
            </h2>
            <ol className="mt-3 list-decimal space-y-4 pl-6">
              <li>
                <span className="font-semibold text-white">A 0-0 draw.</span>{" "}
                Both teams finish without conceding, so both keep a clean sheet,
                and both goalkeepers are normally credited with one.
              </li>
              <li>
                <span className="font-semibold text-white">An own goal.</span>{" "}
                A striker scores twice, and then an opposing defender puts the
                ball into his own net, making it 3-0 to the striker’s team. The
                striker has two goals, not a hat-trick, because the third goal
                is recorded as an own goal by the defender.
              </li>
              <li>
                <span className="font-semibold text-white">A rearranged fixture.</span>{" "}
                A match is moved from Saturday afternoon to Sunday evening for
                television. It is the same fixture on a new date, and the
                teams’ records are not affected.
              </li>
            </ol>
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
              Clean sheet, hat-trick and fixture are conventions used in
              reporting and statistics rather than terms defined in the Laws of
              the Game, so definitions can vary slightly between providers and
              competitions. What counts as a goal follows Law 10 of the Laws of
              the Game published by the International Football Association Board
              (IFAB). For official rules on how a competition schedules and
              reschedules matches, see the rules of that competition.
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
          <Link href="/articles/football-match-time-and-substitutions-explained" className="font-semibold text-green-500 hover:text-green-400">
            Match time and substitutions explained
          </Link>
          <Link href="/articles/how-football-goal-difference-works" className="font-semibold text-green-500 hover:text-green-400">
            How goal difference works
          </Link>
          <Link href="/articles" className="font-semibold text-green-500 hover:text-green-400">
            All articles and guides
          </Link>
        </nav>
      </article>
    </main>
  );
}
