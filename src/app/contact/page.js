import Link from "next/link";

const EMAIL = "apexsports.contact1@gmail.com";
const canonical = "https://apex-sports-frontend.vercel.app/contact";

export const metadata = {
  title: "Contact Apex Sports | Corrections, Questions and Feedback",
  description:
    "How to contact Apex Sports to report an error, ask a question about an article or send feedback.",
  alternates: { canonical },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-[900px] px-5 py-10 text-white sm:px-6 lg:px-8">
      <article>
        <h1 className="text-[clamp(30px,5vw,44px)] font-extrabold leading-tight">
          Contact Apex Sports
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          The quickest way to reach us is by email. Messages are read by
          Muhammad Shahbaz, who runs the site.
        </p>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-extrabold text-white">Email</h2>
          <p className="mt-2 text-lg">
            <a
              href={`mailto:${EMAIL}`}
              className="font-semibold text-green-500 underline"
            >
              {EMAIL}
            </a>
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            We aim to reply within a few working days.
          </p>
        </section>

        <div className="mt-10 space-y-10 text-[16px] leading-8 text-slate-300">
          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Reporting a mistake
            </h2>
            <p>
              If you spot an error in an article, guide or data page, please
              tell us. To help us check it quickly, include:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>The address of the page.</li>
              <li>What is wrong and what you think it should say.</li>
              <li>A link to a source, if you have one.</li>
            </ul>
            <p className="mt-4">
              Verified errors are corrected, as described in our{" "}
              <Link
                href="/editorial-policy"
                className="font-semibold text-green-500 underline"
              >
                editorial policy
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              Other messages
            </h2>
            <p>
              You can also write to us with questions about the site, feedback
              on features such as the points calculator, suggestions for
              guides, or privacy requests. For how we handle personal data, see
              the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-green-500 underline"
              >
                privacy policy
              </Link>
              .
            </p>
            <p className="mt-4">
              Apex Sports does not give betting advice or personal predictions
              by email, and we cannot confirm live scores faster than the
              official sources can.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-extrabold text-white">
              About the site
            </h2>
            <p>
              To learn who runs Apex Sports and where its data comes from, read
              the{" "}
              <Link href="/about" className="font-semibold text-green-500 underline">
                about page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
