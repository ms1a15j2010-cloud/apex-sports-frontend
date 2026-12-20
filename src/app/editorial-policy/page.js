import Link from "next/link";

const EMAIL = "apexsports.contact1@gmail.com";
const canonical = "https://apex-sports-frontend.vercel.app/editorial-policy";

export const metadata = {
  title: "Editorial Policy | How Apex Sports Writes, Checks and Corrects Articles",
  description:
    "How Apex Sports sources its facts, checks match reports and rule explanations, labels data, handles corrections and keeps advertising separate from editorial content.",
  alternates: { canonical },
};

const sections = [
  [
    "Purpose",
    [
      "Apex Sports exists to help football fans follow the game and understand it. Articles and guides should be accurate, clearly explained and honest about what the evidence can and cannot show.",
    ],
  ],
  [
    "Who writes and edits",
    [
      "Articles and guides are written and edited by Muhammad Shahbaz, who is responsible for what is published on the site. Drafting tools, including AI assistants, may be used to help structure and draft text. Every article is read, edited and fact-checked by a person before it is published, and responsibility for its content stays with the publisher.",
    ],
  ],
  [
    "How match reports are checked",
    [
      "Scores, scorers, dates and match events are checked against official sources, such as the competition organiser, the league or the clubs involved, before a report is published. Each match review lists its sources at the foot of the page.",
      "Statistics such as possession, shots and expected goals vary between providers because definitions and models differ. When we quote them we name the provider, and we say when figures are estimates rather than facts.",
    ],
  ],
  [
    "How rule explanations are checked",
    [
      "Guides to the rules are written in plain language and checked against the Laws of the Game published by IFAB. They are explanations, not the rulebook. Each guide shows the date it was last reviewed and links to the official source. Competition rules can differ from the Laws, and the Laws change from season to season, so guides are reviewed when changes are published.",
    ],
  ],
  [
    "Live data pages",
    [
      "Scores, fixtures, results, standings and player statistics on the data pages are supplied automatically by football-data.org and are not edited by hand. They can be delayed or contain errors. If a figure looks wrong, please tell us.",
    ],
  ],
  [
    "Corrections",
    [
      "If we get something wrong, we correct it. Factual errors are fixed as soon as they are verified, and for significant corrections we add a short note to the article saying what changed. To report an error, email the page address and a description of the problem to the address below. We do not remove articles to hide mistakes.",
    ],
  ],
  [
    "Independence and advertising",
    [
      "Apex Sports is not affiliated with any club, league or governing body, and coverage is not influenced by them. Where advertising is shown, it is kept separate from editorial content and does not affect what we write. We do not publish betting tips or accept payment to cover a team, player or product.",
    ],
  ],
];

export default function EditorialPolicyPage() {
  return (
    <main className="mx-auto max-w-[900px] px-5 py-10 text-white sm:px-6 lg:px-8">
      <article>
        <h1 className="text-[clamp(30px,5vw,44px)] font-extrabold leading-tight">
          Editorial Policy
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          This page explains how Apex Sports writes, checks and corrects what
          it publishes.
        </p>
        <p className="mt-3 text-sm text-slate-400">Last updated 20 December 2026</p>

        <div className="mt-10 space-y-10 text-[16px] leading-8 text-slate-300">
          {sections.map(([heading, paragraphs]) => (
            <section key={heading}>
              <h2 className="mb-3 text-2xl font-extrabold text-white">
                {heading}
              </h2>
              {paragraphs.map((p, i) => (
                <p key={i} className={i > 0 ? "mt-4" : ""}>
                  {p}
                </p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Contact
            </h2>
            <p>
              Send corrections, questions and feedback to{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="font-semibold text-green-500 underline"
              >
                {EMAIL}
              </a>
              . You can also read more{" "}
              <Link href="/about" className="font-semibold text-green-500 underline">
                about Apex Sports
              </Link>{" "}
              or visit the{" "}
              <Link href="/contact" className="font-semibold text-green-500 underline">
                contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
