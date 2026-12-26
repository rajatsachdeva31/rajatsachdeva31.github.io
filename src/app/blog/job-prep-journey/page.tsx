import type { Metadata } from "next";

const destination = "/blog/my-job-search-journey-in-canada";

export const metadata: Metadata = {
  title: "My Job Search Journey in Canada",
  alternates: { canonical: destination },
  robots: { index: false, follow: true },
};

export default function LegacyJobPrepJourney() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <p>This article has moved. <a href={destination}>Read My Job Search Journey in Canada.</a></p>
    </>
  );
}
