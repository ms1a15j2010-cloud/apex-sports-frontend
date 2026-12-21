import Link from "next/link";

/* =====================================================
   EDIT THESE TWO LINES BEFORE PUBLISHING
   Use the real person or publisher name you put on your
   About page, and the date you last checked the Laws.
===================================================== */
const AUTHOR_NAME = "Muhammad Shahbaz";
const LAST_REVIEWED = "20 December 2026";

const SLUG = "football-restarts-and-offside-explained";
const canonical = `https://apex-sports-frontend.vercel.app/articles/${SLUG}`;
const TITLE =
  "Football Restarts and Offside Explained: Goal Kicks, Throw-ins, Corners and Offside";
const DESCRIPTION =
  "A plain-English guide to how play restarts when the ball leaves the pitch, and how the offside rule works, with worked examples and a table of what happens in common situations.";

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
  dateModified: "2026-12-20",
  mainEntityOfPage: canonical,
};

const whoRestarts = [
  ["Whole ball crosses the touchline (side)", "Throw-in", "The opponents of the player who touched it last"],
  ["Whole ball crosses the goal line, last touched by an attacker", "Goal kick", "The defending team"],
  ["Whole ball crosses the goal line, last touched by a defender", "Corner kick", "The attacking team"],
];

const situations = [
  ["A throw-in goes straight into the opponents’ goal", "Goal kick to the defending team"],
  ["A throw-in goes straight into the thrower’s own goal", "Corner kick to the opponents"],
  ["A goal kick or corner kick goes straight into the taker’s own goal", "Corner kick to the opponents"],
  ["A corner kick goes directly into the opponents’ goal", "Goal"],
  ["The taker touches the ball a second time before anyone else has", "Indirect free kick to the opponents"],
  ["An attacker receives a pass in an offside position and plays it", "Offside, indirect free kick to the defending team"],
  ["An attacker is in an offside position but does nothing to affect play", "No offence, play continues"],
  ["An attacker receives the ball straight from a throw-in while ahead of the defence", "No offence, offside does not apply"],
];

const faqs = [
  [
    "Can you score directly from a throw-in?",
    "No. If the ball goes directly into the opponents’ goal from a throw-in, the restart is a goal kick, and if it goes into the thrower’s own goal, a corner kick is given to the opponents. A goal can only follow once another player has touched the ball.",
  ],
  [
    "Can you score directly from a corner kick?",
    "Yes, against the opposing team. A corner that curls directly into the opponents’ net is a goal. If it somehow ends up in the kicker’s own goal, the opponents get a corner instead.",
  ],
  [
    "Does the ball have to leave the penalty area at a goal kick?",
    "No. The ball is in play as soon as it is kicked and clearly moves. Older versions of the Laws required it to leave the penalty area, which is why you may still read that rule on older sites.",
  ],
  [
    "Is the goalkeeper always the last defender for offside?",
    "No. Offside is judged against the second-last opponent. Often that is an outfield defender because the goalkeeper is the last opponent, but any two opponents can fill those roles.",
  ],
  [
    "Can a player be offside in their own half?",
    "No. A player has to be in the opponents’ half to be in an offside position.",
  ],
  [
    "Does the halfway line count as the opponents’ half?",
    "No. A player level with the halfway line is not in the opponents’ half, so cannot be in an offside position.",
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
                  className={`px-4 py-3 ${i === 0 ? "text-white" : "text-slate-300"}`}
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

export default function RestartsAndOffsideGuide() {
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
            Football Restarts and Offside Explained
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Every time the ball leaves the pitch, play restarts in one of three
            ways, and every time an attacker runs behind a defence, the offside
            rule decides whether the move counts. This guide covers both, with
            worked examples.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            By {AUTHOR_NAME}. Last reviewed {LAST_REVIEWED} against the IFAB
            Laws of the Game.
          </p>
        </header>

        <section className="mb-9 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-extrabold text-white">The short version</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
            <li>Which restart you get depends on where the ball went out and who touched it last.</li>
            <li>Offside is judged at the instant a teammate plays the ball, not when it arrives.</li>
            <li>Being in an offside position is not an offence on its own. The player has to get involved in play.</li>
            <li>You cannot be offside straight from a throw-in, goal kick or corner kick.</li>
          </ul>
        </section>

        <div className="space-y-10 text-[16px] leading-8 text-slate-300">
          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Which restart do you get?
            </h2>
            <p>
              The ball is out of play when the whole of it has crossed a
              boundary line, either on the ground or in the air. Only two
              things then matter: which line it crossed, and which team touched
              it last. Nothing else, such as how hard it was hit or how close
              the player was, changes the restart.
            </p>
            <Table
              head={["What happened", "Restart", "Who takes it"]}
              rows={whoRestarts}
            />
            <p className="mt-4">
              A simple way to remember it: the team that touched the ball last
              never takes the restart. On the sidelines the other team gets the
              throw-in. At the goal line, the defending team takes the goal
              kick when an attacker touched it last, and the attacking team
              takes the corner when a defender did.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              The throw-in
            </h2>
            <p>
              A throw-in is awarded when the whole ball crosses the touchline.
              It goes to the opponents of the player who touched the ball last,
              and it is taken from the point where the ball left the pitch.
            </p>
            <p className="mt-4">
              The thrower must face the field and keep part of each foot either
              on the touchline or on the ground outside it. The ball is
              delivered with both hands, from behind and over the head. Opponents
              have to stand at least 2 metres from the spot. The ball is in play
              once it enters the field, and the thrower cannot touch it again
              until another player has.
            </p>
            <p className="mt-4">
              The most common error is a foul throw: lifting a foot, throwing
              with one hand, or releasing the ball from in front of the head.
              The throw-in then passes to the other team. It is also why a
              throw-in is one of the few restarts from which you cannot score
              directly. If the throw goes into the opponents’ net, a goal kick
              is given, and if it goes into the thrower’s own net, the
              opponents get a corner.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              The goal kick
            </h2>
            <p>
              A goal kick is awarded when the whole ball crosses the goal line
              and the attacking team touched it last, provided no goal was
              scored. The defending team takes it from anywhere inside the goal
              area, with the ball stationary.
            </p>
            <p className="mt-4">
              The ball is in play as soon as it is kicked and clearly moves. It
              no longer has to leave the penalty area, a change that made short
              goal kicks to a defender or goalkeeper a normal part of
              build-up play. Opposing players must stay outside the penalty area
              until the ball is in play, which is why pressing teams often wait
              on the edge of the box and then rush forward at the first pass.
            </p>
            <p className="mt-4">
              A goal can be scored directly from a goal kick against the
              opponents, though it is rare. If a goal kick enters the taker’s own
              goal, a corner is awarded to the opponents.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              The corner kick
            </h2>
            <p>
              A corner is awarded when the whole ball crosses the goal line,
              the defending team touched it last, and no goal was scored. The
              attacking team takes it from the corner area on the side where the
              ball went out. The ball sits inside that area, the corner flag
              must stay in place, and opponents must be at least 9.15 metres
              (10 yards) away until the ball is in play.
            </p>
            <p className="mt-4">
              The ball is in play when kicked and clearly moves; it does not
              have to leave the corner area. The kicker cannot touch it again
              until someone else has. Unlike a throw-in, a goal can be scored
              directly from a corner against the opponents.
            </p>
            <p className="mt-4">
              Corners matter in the statistics because they are a regular source
              of chances. If you want to read them alongside shots and
              possession, see our guide to{" "}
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
              The offside rule
            </h2>
            <p>
              Offside has two separate parts, and most confusion comes from
              mixing them up. The first is being in an offside position. The
              second is committing an offside offence.
            </p>

            <h3 className="mb-2 mt-6 text-xl font-bold text-white">
              Part one: the offside position
            </h3>
            <p>
              A player is in an offside position when, at the moment a teammate
              plays or touches the ball, any part of their head, body or feet
              is in the opponents’ half and is closer to the opponents’ goal
              line than both the ball and the second-last opponent. Hands and
              arms do not count, so a goalkeeper stretching out an arm does
              not move the line.
            </p>
            <p className="mt-4">
              Being level with the second-last opponent, or with the last two
              opponents, is not offside. Neither is being in your own half, or
              being behind or level with the ball.
            </p>

            <h3 className="mb-2 mt-6 text-xl font-bold text-white">
              Part two: the offence
            </h3>
            <p>
              A player in an offside position is only penalised if they become
              involved in active play. That means interfering with play by
              touching a ball played by a teammate, interfering with an
              opponent by blocking their line of sight or challenging them for
              the ball, or gaining an advantage by playing a ball that has
              rebounded from the goalpost, crossbar or an official, or has been
              deliberately saved by an opponent.
            </p>
            <p className="mt-4">
              When an offence is given, the opposing team takes an indirect free
              kick from where the offending player became involved.
            </p>

            <h3 className="mb-2 mt-6 text-xl font-bold text-white">
              Four worked examples
            </h3>
            <ol className="mt-3 list-decimal space-y-4 pl-6">
              <li>
                <span className="font-semibold text-white">A clear offence.</span>{" "}
                A midfielder plays a through ball. The striker is two metres
                beyond the second-last defender when it is played, runs on to
                it and shoots. The position is offside and the striker
                touched the ball, so the goal is disallowed.
              </li>
              <li>
                <span className="font-semibold text-white">Offside position, no offence.</span>{" "}
                The same pass is played, but it is meant for a different,
                onside, teammate. The first striker is ahead of the line but
                does not touch the ball or affect a defender, so play
                continues.
              </li>
              <li>
                <span className="font-semibold text-white">Blocking the goalkeeper.</span>{" "}
                A striker stands in an offside position directly in front of
                the goalkeeper as a shot is taken, and the keeper cannot see the
                ball. The striker never touches it, but by obstructing the
                keeper’s view they have interfered with an opponent, so
                offside is given.
              </li>
              <li>
                <span className="font-semibold text-white">Deliberate defensive play.</span>{" "}
                A defender deliberately plays the ball and it reaches an
                attacker who was in an offside position. Because an opponent
                deliberately played it, the attacker is not treated as having
                gained an advantage, and play continues. A deliberate save by
                a goalkeeper is the exception.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Why you cannot be offside from a restart
            </h2>
            <p>
              A player cannot be offside when they receive the ball directly
              from a throw-in, a goal kick or a corner kick. This is written
              into Law 11 as an exemption, so a player who is ahead of the
              defence when a throw-in is taken can still receive it without
              being penalised.
            </p>
            <p className="mt-4">
              The exemption only applies to the first pass. If the receiver
              passes to a teammate who is in an offside position at the
              moment the ball is played, normal offside rules apply from that
              point.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              What happens if&hellip;
            </h2>
            <Table head={["Situation", "Result"]} rows={situations} />
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Common misunderstandings
            </h2>
            <ul className="list-disc space-y-3 pl-6">
              <li>
                <span className="font-semibold text-white">“Offside is checked when the player receives the ball.”</span>{" "}
                It is checked when the teammate plays it. A player who starts
                level and runs on is onside; one who starts ahead of the line
                and waits is not.
              </li>
              <li>
                <span className="font-semibold text-white">“The goalkeeper is always the last defender.”</span>{" "}
                The rule uses the second-last opponent, and that opponent can
                be anyone.
              </li>
              <li>
                <span className="font-semibold text-white">“A corner is given when the attacker last touched the ball.”</span>{" "}
                It is the other way round. A corner needs the defender to have
                touched it last; an attacker touching it last gives a goal
                kick.
              </li>
              <li>
                <span className="font-semibold text-white">“VAR changes who is offside.”</span>{" "}
                Video review checks the same positions, at the same moment,
                with better tools. The definition of offside is unchanged.
              </li>
            </ul>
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
              rulebook. Rules were checked against the Laws of the Game
              published by the International Football Association Board
              (IFAB): Law 11 for offside, Law 15 for throw-ins, Law 16 for
              goal kicks and Law 17 for corner kicks. Competition rules and
              future changes can differ, so check the current edition for
              authoritative wording.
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
          <Link href="/articles/how-football-points-work" className="font-semibold text-green-500 hover:text-green-400">
            How football points work
          </Link>
          <Link href="/articles/how-to-read-football-fixtures-and-match-results" className="font-semibold text-green-500 hover:text-green-400">
            How to read fixtures and results
          </Link>
          <Link href="/articles" className="font-semibold text-green-500 hover:text-green-400">
            All articles and guides
          </Link>
        </nav>
      </article>
    </main>
  );
}
