import Link from "next/link";

export const metadata = {
  title: "Page not found | Parvej Shah",
  description: "This page could not be found. Read the Minions.AI case studies or go back home.",
};

export default function NotFound() {
  return (
    <main id="main">
      <section className="site-white">
        <div className="mx-auto max-w-[760px] px-5 py-24 sm:px-8 sm:py-32">
          <p className="site-eyebrow">404</p>
          <h1 className="site-display mt-4 text-[44px] sm:text-[64px]">
            This page missed its <em>call.</em>
          </h1>
          <p className="site-sub mt-5 text-[19px] sm:text-[21px]">
            The page you are looking for does not exist, or it has moved.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/case-studies" className="site-btn">
              See the case studies
            </Link>
            <Link href="/" className="site-link text-[16px]">
              Go home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
