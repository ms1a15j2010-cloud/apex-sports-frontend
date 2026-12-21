import Link from "next/link";

const EMAIL = "apexsports.contact1@gmail.com";
const canonical = "https://apex-sports-frontend.vercel.app/about";

export const metadata = {
  title: "About Apex Sports | Football Scores, Guides and Match Analysis",
  description:
    "Apex Sports is an independent football website covering scores, fixtures, results, standings and top scorers, with written match analysis and plain-English guides. Learn who runs it and where the data comes from.",
  alternates: { canonical },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[900px] px-5 py-10 text-white sm:px-6 lg:px-8">
      <article>
        <h1 className="text-[clamp(30px,5vw,44px)] font-extrabold leading-tight">
          About Apex Sports
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Apex Sports is an independent football website. It brings together
          scores, fixtures, results, league tables and top scorers, alongside
          written match analysis and plain-English guides to how football
          works. Coverage currently centres on the Premier League, with
          occasional reviews of international matches.
        </p>

        <div className="mt-10 space-y-10 text-[16px] leading-8 text-slate-300">
          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Who runs Apex Sports
            </h2>
            <p>
              Apex Sports is run by Muhammad Shahbaz, who writes and edits the
              articles and guides and looks after the website. You can contact
              him directly at{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="font-semibold text-green-500 underline"
              >
                {EMAIL}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              What you will find here
            </h2>
            <ul className="list-disc space-y-3 pl-6">
              <li>
                <Link href="/live" className="font-semibold text-green-500 underline">Live scores</Link>,{" "}
                <Link href="/fixtures/epl" className="font-semibold text-green-500 underline">fixtures</Link>,{" "}
                <Link href="/results/epl" className="font-semibold text-green-500 underline">results</Link>,{" "}
                <Link href="/standings/epl" className="font-semibold text-green-500 underline">standings</Link>{" "}
                and{" "}
                <Link href="/top-scorers/epl" className="font-semibold text-green-500 underline">top scorers</Link>{" "}
                for the Premier League.
              </li>
              <li>
                Written match reviews that combine scores and key events with
                published statistics, and explain where those numbers have
                limits.
              </li>
              <li>
                <Link href="/articles" className="font-semibold text-green-500 underline">
                  Guides
                </Link>{" "}
                to rules, points, standings, goal difference and how to read
                match statistics.
              </li>
              <li>
                A{" "}
                <Link
                  href="/tools/league-points-calculator"
                  className="font-semibold text-green-500 underline"
                >
                  league points calculator
                </Link>{" "}
                for working out points and goal difference.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Where the information comes from
            </h2>
            <p>
              Scores, fixtures, standings and player statistics on the data
              pages are supplied automatically by football-data.org and shown
              without manual editing. Written articles are checked against
              official competition, league and club reports, and the sources
              are listed at the foot of each article. Explanations of the rules
              follow the Laws of the Game published by the International
              Football Association Board (IFAB).
            </p>
            <p className="mt-4">
              Our{" "}
              <Link
                href="/editorial-policy"
                className="font-semibold text-green-500 underline"
              >
                editorial policy
              </Link>{" "}
              explains in more detail how articles are written, checked and
              corrected.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Limits you should know about
            </h2>
            <p>
              Live data can arrive late or contain errors, so use official
              league and club channels for anything where accuracy matters.
              Apex Sports does not offer betting tips or odds.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Independence
            </h2>
            <p>
              Apex Sports is not affiliated with any club, league or governing
              body. Team names and crests belong to their respective owners
              and are shown to identify the teams.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Get in touch
            </h2>
            <p>
              Found a mistake, or have a question or suggestion? See our{" "}
              <Link href="/contact" className="font-semibold text-green-500 underline">
                contact page
              </Link>
              . Our{" "}
              <Link href="/privacy-policy" className="font-semibold text-green-500 underline">
                privacy policy
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-semibold text-green-500 underline">
                terms
              </Link>{" "}
              explain how the site handles data and use.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
