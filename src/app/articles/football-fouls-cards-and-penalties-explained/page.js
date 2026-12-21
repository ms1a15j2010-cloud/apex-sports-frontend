import Link from "next/link";

/* =====================================================
   Author and review date shown on the page.
   Update LAST_REVIEWED whenever you re-check the Laws.
===================================================== */
const AUTHOR_NAME = "Muhammad Shahbaz";
const LAST_REVIEWED = "20 December 2026";

const SLUG = "football-fouls-cards-and-penalties-explained";
const canonical = `https://apex-sports-frontend.vercel.app/articles/${SLUG}`;
const TITLE =
  "Football Fouls, Cards, Free Kicks and Penalties Explained";
const DESCRIPTION =
  "How referees decide what is a foul, when a yellow or red card is shown, how direct and indirect free kicks differ, what counts as handball, and how a penalty kick works, with worked examples.";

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

const levels = [
  ["Careless", "The player showed a lack of attention or consideration, or acted without precaution.", "Free kick, no card"],
  ["Reckless", "The player acted with disregard for the danger to an opponent, or the consequences of the challenge.", "Free kick and a yellow card"],
  ["Excessive force", "The player far exceeded the force needed and put the opponent’s safety at risk.", "Free kick and a red card"],
];

const freeKickTypes = [
  ["Direct free kick", "Yes, against the opponents, straight from the kick", "Fouls such as tripping, pushing, kicking, holding and handball"],
  ["Indirect free kick", "Only if another player touches the ball first", "Dangerous play, obstruction without contact, offside, and some goalkeeper offences"],
];

const cards = [
  ["Yellow card (caution)", "Reckless challenges, dissent, unsporting behaviour, delaying a restart, persistent fouling, stopping a promising attack, entering or leaving the pitch without permission", "The player stays on and is now on a warning"],
  ["Red card (sending-off)", "Serious foul play, violent conduct, spitting or biting, denying an obvious goal-scoring opportunity, offensive or abusive language or gestures, or a second yellow card", "The player must leave and cannot be replaced, so the team plays a player short"],
];

const faqs = [
  [
    "Is a yellow card shown for every foul?",
    "No. Most fouls are careless and result only in a free kick. A card depends on how the foul was committed, or on what it prevented, not just on the fact that it was a foul.",
  ],
  [
    "What happens after two yellow cards?",
    "A second yellow card in the same match becomes a red card, and the player is sent off. The first caution is not wiped away by a sending-off, but how it carries over to later matches is a competition rule, not a Law of the Game.",
  ],
  [
    "Can a penalty be scored directly?",
    "Yes. A penalty is taken at the goal with only the goalkeeper to beat, so the ball can go straight in. If the kick rebounds from the goalkeeper, post or crossbar, play carries on.",
  ],
  [
    "Does a foul on the line of the penalty area count as inside it?",
    "Yes. The lines are part of the area, so an offence on the line is treated as inside the penalty area.",
  ],
  [
    "Can the referee let play continue after a foul?",
    "Yes. If the team that was fouled still has an advantage, the referee can let play go on, and can go back to the original foul within a few seconds if the advantage does not come to anything.",
  ],
  [
    "Is every handball a foul?",
    "No. The offence is a deliberate touch with the hand or arm, or having the arm in a position that makes the body unnaturally bigger. A goal scored directly from a hand or arm is also an offence, even if it was accidental.",
  ],
];

function Table({ head, rows }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-slate-800">
      <table className="w-full min-w-[620px] text-left text-sm">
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

export default function FoulsCardsAndPenaltiesGuide() {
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
            Football Fouls, Cards, Free Kicks and Penalties Explained
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            When a referee blows the whistle for a foul, three decisions follow:
            what kind of restart to give, whether the player gets a card, and
            where the kick is taken from. This guide explains how each one is
            made, with worked examples.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            By {AUTHOR_NAME}. Last reviewed {LAST_REVIEWED} against the IFAB
            Laws of the Game.
          </p>
        </header>

        <section className="mb-9 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-extrabold text-white">The short version</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-slate-300">
            <li>A foul is a free kick. The card depends on how it was committed, not on the foul itself.</li>
            <li>A direct free kick can score straight away. An indirect one needs a second touch first.</li>
            <li>A foul that would be a direct free kick, committed by a defender inside their own penalty area, is a penalty.</li>
            <li>Yellow is a warning. Red is a sending-off, and the team cannot replace the player.</li>
          </ul>
        </section>

        <div className="space-y-10 text-[16px] leading-8 text-slate-300">
          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              What counts as a foul
            </h2>
            <p>
              A foul is an offence by a player against an opponent while the
              ball is in play, such as kicking, tripping, pushing, striking,
              holding or making a tackle or challenge that is not allowed. Fair
              challenges are part of the game. Players can compete for the ball,
              use their body to shield it and make clean tackles. A foul needs
              a challenge that is careless, reckless or uses excessive force.
            </p>
            <Table
              head={["Level", "What the referee sees", "Usual outcome"]}
              rows={levels}
            />
            <p className="mt-4">
              The same contact can fall on different sides of these lines
              depending on speed, direction and intent. That is why two tackles
              that look similar on television can get different decisions.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Direct and indirect free kicks
            </h2>
            <p>
              Most fouls give the other team a free kick from the place where
              the offence happened. There are two types, and the difference
              is whether the kicker can score directly.
            </p>
            <Table
              head={["Type", "Can it score directly?", "Typical offences"]}
              rows={freeKickTypes}
            />
            <p className="mt-4">
              For an indirect free kick, the referee raises one arm above their
              head and keeps it there until the ball has touched another player
              or gone out of play. If an indirect kick goes straight into the
              net without a second touch, it is not a goal.
            </p>
            <p className="mt-4">
              The ball must be still when it is kicked, and the kicker cannot
              touch it again until another player has. Opponents must stay at
              least 9.15 metres (10 yards) away until the ball is in play. When
              defenders build a wall of three or more players, the attacking
              team must keep at least one metre from it. Offside can be given
              from a free kick, unlike a throw-in, goal kick or corner.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Handball
            </h2>
            <p>
              Handball is one of the most debated decisions in football because
              the ball touching a hand is not automatically an offence. A player
              commits the offence by deliberately touching the ball with the
              hand or arm, including moving the hand or arm toward the ball, or
              by having their arm in a position that makes the body
              unnaturally bigger and is then hit by the ball. Scoring a goal
              directly from the hand or arm is also an offence, even if it was
              accidental.
            </p>
            <p className="mt-4">
              The referee considers how far the ball travelled, how
              unexpected it was and where the arm was. A handball by a
              defender inside their own penalty area gives a penalty, and a
              deliberate handball that stops a goal can bring a sending-off.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Yellow and red cards
            </h2>
            <p>
              Cards are for misconduct, which includes fouls but also things
              like dissent and time-wasting. A card can be shown for a foul, for
              behaviour when the ball is out of play, or even to a substitute.
            </p>
            <Table
              head={["Card", "Typical reasons", "Consequence"]}
              rows={cards}
            />
            <p className="mt-4">
              A sending-off for denying an obvious goal-scoring opportunity has
              a special case. If a defender fouls an attacker inside the
              penalty area while genuinely trying to play the ball, the
              punishment is a penalty and a yellow card rather than a red.
              Holding, pulling or pushing, or a foul with no attempt to reach
              the ball, still brings a red card. How long a player is
              suspended afterwards is set by each competition, not by the Laws
              of the Game.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              The penalty kick
            </h2>
            <p>
              A penalty is awarded when a defender commits an offence that would
              normally give a direct free kick, and does so inside their own
              penalty area while the ball is in play. What matters is where the
              offence happened, not where the ball ended up.
            </p>
            <p className="mt-4">
              The ball is placed on the penalty mark, 11 metres from goal. The
              goalkeeper must stay on the goal line between the posts, facing the
              kicker, until the ball is kicked, and must have at least part of
              one foot on or in line with the goal line. Everyone else must be
              outside the penalty area, behind the penalty mark and at least
              9.15 metres from the ball. The kicker must kick the ball
              forward and cannot touch it again until another player has.
            </p>
            <p className="mt-4">
              A kicker may feint during the run-up, but feinting after the run-up
              is complete is treated as unsporting behaviour and is cautioned.
              If the goalkeeper leaves the line too early and saves the kick,
              it is retaken. If the ball rebounds from the goalkeeper, post or
              crossbar, play continues like any other moment in the match.
              Penalty shoot-outs use the same kick but follow a different
              procedure.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Five worked examples
            </h2>
            <ol className="mt-3 list-decimal space-y-4 pl-6">
              <li>
                <span className="font-semibold text-white">A late but light tackle.</span>{" "}
                A midfielder arrives a moment late and clips an opponent’s
                ankle with little force. Free kick, no card.
              </li>
              <li>
                <span className="font-semibold text-white">A lunge from behind.</span>{" "}
                A defender slides in at speed with no chance of winning the ball
                cleanly. This is reckless, so a free kick and a yellow card.
              </li>
              <li>
                <span className="font-semibold text-white">Stopping a counter-attack.</span>{" "}
                A midfielder pulls an attacker’s shirt to stop a fast break in
                the middle of the pitch. This is a free kick and a yellow card
                for stopping a promising attack.
              </li>
              <li>
                <span className="font-semibold text-white">The last defender.</span>{" "}
                An attacker is running clear on goal when the last defender
                drags them down outside the box, with no attempt to play the
                ball. A free kick and a red card for denying an obvious
                goal-scoring opportunity.
              </li>
              <li>
                <span className="font-semibold text-white">Contact on the line.</span>{" "}
                A defender trips an attacker, and the contact happens on the
                white line of the penalty area. The line belongs to the area, so
                this is a penalty.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Advantage
            </h2>
            <p>
              The referee does not have to stop play at every foul. If the
              team that was fouled still has a promising attack, the referee can
              signal advantage and let play go on. If the advantage does not
              develop within a few seconds, play can be brought back for the
              original foul, and any card that was deserved can still be shown
              at the next stoppage.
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
              This guide is a plain-language explanation, not the official
              rulebook. It was checked against the Laws of the Game published
              by the International Football Association Board (IFAB): Law 12
              for fouls and misconduct, Law 13 for free kicks and Law 14 for
              penalty kicks. Competition rules, including suspensions and
              disciplinary procedure, differ between tournaments, and the Laws
              are revised each season, so check the current edition for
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
          <Link href="/articles/football-restarts-and-offside-explained" className="font-semibold text-green-500 hover:text-green-400">
            Football restarts and offside explained
          </Link>
          <Link href="/articles/how-football-points-work" className="font-semibold text-green-500 hover:text-green-400">
            How football points work
          </Link>
          <Link href="/articles" className="font-semibold text-green-500 hover:text-green-400">
            All articles and guides
          </Link>
        </nav>
      </article>
    </main>
  );
}
