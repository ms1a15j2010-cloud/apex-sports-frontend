import Link from "next/link";

/* =====================================================
   Author and review date shown on the page.
   Update LAST_REVIEWED whenever you re-check the Laws.
===================================================== */
const AUTHOR_NAME = "Muhammad Shahbaz";
const LAST_REVIEWED = "21 December 2026";

const SLUG = "football-match-time-and-substitutions-explained";
const canonical = `https://apex-sports-frontend.vercel.app/articles/${SLUG}`;
const TITLE =
  "Football Match Time, Added Time, Extra Time and Substitutions Explained";
const DESCRIPTION =
  "How long a football match lasts, how referees decide added time, when extra time and penalty shoot-outs are used, and how substitutions work, with worked examples.";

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

const addedTimeCauses = [
  ["Substitutions", "Each change takes time while the player leaves and the replacement enters."],
  ["Injuries", "Assessing an injured player, and removing them from the pitch."],
  ["Time-wasting", "Delaying throw-ins, goal kicks, free kicks or substitutions."],
  ["Discipline", "Time taken to show cards and deal with confrontations."],
  ["Goal celebrations", "Time lost while goals are celebrated."],
  ["Video reviews", "Delays for VAR checks and on-field reviews."],
  ["Medical breaks", "Drinks or cooling breaks, and other medical stoppages."],
];

const stages = [
  ["Normal time", "Two halves of 45 minutes, with a half-time interval of up to 15 minutes", "Every match"],
  ["Added time", "Extra minutes at the end of each half to replace time lost", "Every match"],
  ["Extra time", "Two further periods, normally 15 minutes each", "Only in knockout matches that are level"],
  ["Penalty shoot-out", "Teams alternate kicks from the penalty mark", "Only if still level after extra time"],
];

const faqs = [
  [
    "Does the clock stop in football?",
    "No. The clock runs continuously, and the referee adds the time lost at the end of each half. This is why the official time can differ from the time shown to spectators.",
  ],
  [
    "Is the added time shown on the board exact?",
    "No. It is the minimum additional time. The referee can play longer if further delays happen during that time, and a half is extended if a penalty kick still has to be taken.",
  ],
  [
    "Do goals in extra time count?",
    "Yes. Goals in extra time count towards the final score. Goals scored in a penalty shoot-out do not count in the match score.",
  ],
  [
    "Can a team use more substitutes in extra time?",
    "In many competitions, yes. Competition rules can allow each team one additional substitute in extra time, so check the rules of the tournament you are watching.",
  ],
  [
    "Can a player who has been substituted come back on?",
    "In normal competitions, no. Once a player has been replaced, they cannot take further part in the match. Some lower-level and youth competitions allow rolling substitutions, but that is a competition choice.",
  ],
  [
    "Can a player who is sent off be replaced?",
    "No. If a player receives a red card, the team plays on with one player fewer.",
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

export default function MatchTimeAndSubstitutionsGuide() {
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
            Football Match Time, Added Time, Extra Time and Substitutions
            Explained
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            A football match is 90 minutes long, yet the final whistle rarely
            comes at exactly 90. This guide explains why, what happens when a
            knockout match is level, and how substitutions fit into the clock.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            By {AUTHOR_NAME}. Last reviewed {LAST_REVIEWED} against the IFAB
            Laws of the Game.
          </p>
        </header>

        <section className="mb-9 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-extrabold text-white">The short version</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
            <li>A match is two halves of 45 minutes, and the clock never stops.</li>
            <li>The referee adds time at the end of each half to make up for time lost.</li>
            <li>Extra time and penalties are only used in knockout matches that finish level.</li>
            <li>Substitutes are limited by the competition, and a replaced player cannot return in most competitions.</li>
          </ul>
        </section>

        <div className="space-y-10 text-[16px] leading-8 text-slate-300">
          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              The stages of a match
            </h2>
            <p>
              Most matches finish after normal time and added time. Knockout
              matches that need a winner can add two more stages if the score
              is level.
            </p>
            <Table
              head={["Stage", "What it is", "When it is used"]}
              rows={stages}
            />
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Why matches last longer than 90 minutes
            </h2>
            <p>
              The clock keeps running when the ball goes out of play, when a
              goal is scored and while players receive treatment. To make up
              for the time lost, the referee adds extra minutes at the end of
              each half. Added time is sometimes called stoppage time or
              injury time, though injuries are only one of the reasons.
            </p>
            <p className="mt-4">
              The referee allows for time lost through:
            </p>
            <Table
              head={["Cause", "What it means"]}
              rows={addedTimeCauses}
            />
            <p className="mt-4">
              The fourth official shows the minimum amount of added time on a
              board at the end of the half. It is a minimum, not a promise. If
              more delays happen during that period, the referee can add to it.
              If a penalty kick is awarded in added time, the half is extended
              until the penalty has been completed.
            </p>
            <p className="mt-4">
              Added time is a judgement, which is why two matches with
              similar numbers of stoppages can finish at different times. When
              you look at how late a match went, the match report should list
              the official figure given by the fourth official.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Extra time and penalty shoot-outs
            </h2>
            <p>
              A league match that ends level is a draw, and both teams take a
              point. Knockout competitions need a winner, so competition rules
              decide what happens next. The usual route is extra time: two
              further periods, normally of 15 minutes each, played after a short
              break. Goals scored in extra time count towards the final score.
            </p>
            <p className="mt-4">
              If the teams are still level after extra time, the match is
              decided by a penalty shoot-out. Each team takes kicks from the
              penalty mark in turn, and goals scored in the shoot-out do not
              change the match score. Some competitions skip extra time and go
              straight to penalties, and some use a replay instead, so
              the format is always set by the tournament, not by the Laws of the
              Game.
            </p>
            <p className="mt-4">
              To see how this fits with points and tables, read our guide to{" "}
              <Link
                href="/articles/how-football-points-work"
                className="font-semibold text-green-500 underline"
              >
                how football points work
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Substitutions
            </h2>
            <p>
              Each team starts with eleven players, and the Laws of the Game
              allow competitions to decide how many substitutes can be named
              and how many can be used. Many major competitions now allow up to
              five substitutions per team. When five are allowed, teams
              normally have three opportunities to make changes during the
              match, plus the half-time break. Several players changed at the
              same time count as a single opportunity. Competitions may also
              allow extra substitutes in extra time, or for suspected head
              injuries.
            </p>
            <p className="mt-4">
              The process follows set steps. The referee must be told before a
              substitution is made. The player being replaced leaves the pitch
              at the nearest point on the boundary line, unless the referee
              says otherwise. The substitute may only come on at the halfway
              line, during a stoppage, once the player has left and the
              referee has given a signal. The substitute becomes a player at
              the moment they enter the pitch, and the replaced player becomes
              a substitute who can take no further part in the match.
            </p>
            <p className="mt-4">
              Substitutes are subject to the referee’s authority even before
              they enter. A substitute who misbehaves from the bench can be
              shown a card, and a substitute who is sent off cannot be
              replaced. A player who has been sent off from the pitch cannot be
              replaced either, so the team plays with fewer players. For more on
              cards, see our guide to{" "}
              <Link
                href="/articles/football-fouls-cards-and-penalties-explained"
                className="font-semibold text-green-500 underline"
              >
                fouls, cards and penalties
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Four worked examples
            </h2>
            <ol className="mt-3 list-decimal space-y-4 pl-6">
              <li>
                <span className="font-semibold text-white">A busy second half.</span>{" "}
                Five substitutions, a long injury check and a VAR review all
                happen in the second half. The fourth official shows eight
                minutes of added time. If a further injury occurs during those
                eight minutes, the referee can add to it.
              </li>
              <li>
                <span className="font-semibold text-white">A late penalty.</span>{" "}
                A penalty is awarded in the final minute of added time. The
                half does not end at the signalled minute. It continues until
                the penalty has been taken and its outcome decided.
              </li>
              <li>
                <span className="font-semibold text-white">A level cup tie.</span>{" "}
                A knockout match ends 1-1 after 90 minutes plus added time.
                Extra time is played and ends 2-2. The match goes to a
                shoot-out, which is won 4-3. The official score is recorded as
                2-2, with the shoot-out result noted alongside it.
              </li>
              <li>
                <span className="font-semibold text-white">Using the substitution windows.</span>{" "}
                A team that is allowed five substitutions makes two changes at
                one stoppage in the second half, then one more at a second
                stoppage. That uses two of its three opportunities and three of
                its five substitutes, so it still has one opportunity and two
                substitutions left.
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
              This guide is a plain-language explanation, not the official
              rulebook. It was checked against the Laws of the Game published
              by the International Football Association Board (IFAB): Law 3
              for the number of players and substitutions, Law 7 for the
              duration of the match including added time, and Law 10 for
              determining the outcome. Competition rules decide how
              many substitutes are allowed, and how knockout matches are
              settled, and the Laws are revised each season, so check the
              current edition for authoritative wording.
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
            Football restarts and offside explained
          </Link>
          <Link href="/articles/football-fouls-cards-and-penalties-explained" className="font-semibold text-green-500 hover:text-green-400">
            Fouls, cards and penalties explained
          </Link>
          <Link href="/articles" className="font-semibold text-green-500 hover:text-green-400">
            All articles and guides
          </Link>
        </nav>
      </article>
    </main>
  );
}
