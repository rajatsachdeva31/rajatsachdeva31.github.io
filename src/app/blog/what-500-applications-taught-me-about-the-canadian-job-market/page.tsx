import type { Metadata } from "next";

const destination = "/blog/my-job-search-journey-in-canada";

export const metadata: Metadata = {
  title: "My Job Search in Canada",
  alternates: { canonical: destination },
  robots: { index: false, follow: true },
};

export default function LegacyApplicationsArticle() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <p>These articles are now combined into one guide. <a href={destination}>Read My Job Search in Canada: 500+ Applications and Two Offers.</a></p>
    </>
  );
}
