import { notFound } from "next/navigation";
import { RockinMoments } from "@/components/site/RockinValues";
import { values } from "@/lib/site/content";

// Preview-only page: the alternative values layout, for Parvej to compare.
// It never exists on the live site.
export const metadata = { robots: { index: false, follow: false } };

export default function ValuesMomentsPreview() {
  if (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") notFound();
  return (
    <main id="main">
      <section className="site-gray">
        <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
          <RockinMoments values={values} />
        </div>
      </section>
    </main>
  );
}
