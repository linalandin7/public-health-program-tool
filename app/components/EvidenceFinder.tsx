"use client";
const resources = [
  {
    name: "PubMed",
    url: "https://pubmed.ncbi.nlm.nih.gov/",
    description:
      "Find biomedical and public health literature, including citations from MEDLINE.",
    access: "Free to search. Some full-text articles require library access.",
  },
  {
    name: "EMBASE",
    url: "https://www.embase.com/",
    description:
      "Explore biomedical and health research using the Embase database.",
    access: "Usually requires an institutional or library subscription.",
  },
  {
    name: "JoVE",
    url: "https://www.jove.com/",
    description:
      "Explore research and educational videos. Check whether an item is a research publication or a teaching resource.",
    access: "Some content requires an institutional or personal subscription.",
  },
  {
    name: "MEDLINE (Ovid)",
    url: "https://ovidsp.ovid.com/",
    description:
      "Search MEDLINE through the Ovid platform. Sign in through your library and select its MEDLINE database.",
    access: "Usually requires institutional or library access.",
  },
] as const;
export function EvidenceFinder() {
  return (
    <section
      className="evidence-finder"
      aria-labelledby="evidence-finder-title"
    >
      <span className="eyebrow">FIND SUPPORTING EVIDENCE</span>
      <h2 id="evidence-finder-title">Research Resources</h2>
      <p>
        Choose a resource below. Each opens in a new tab so your plan stays open
        here. Search on the resource’s own website, then bring useful sources
        back to your evidence library.
      </p>
      <div className="evidence-resource-grid">
        {resources.map((resource) => (
          <article key={resource.name}>
            <h3>{resource.name}</h3>
            <p>{resource.description}</p>
            <p className="evidence-help">{resource.access}</p>
            <a
              className="btn primary"
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open {resource.name} (New Tab)
            </a>
          </article>
        ))}
      </div>
      <div className="evidence-next">
        <h3>Bring The Evidence Back To Your Plan</h3>
        <ol>
          <li>
            Look for your health topic, priority population, and intervention in
            the resource you choose.
          </li>
          <li>
            Check the publication date, study design, findings, limitations, and
            peer-review status.
          </li>
          <li>
            Add the citation and link to the evidence library below, then record
            how it informs your program.
          </li>
        </ol>
        <p>
          These links do not automatically search, import articles, or verify
          findings. If a resource asks you to sign in, use your library or
          institution’s access route.
        </p>
      </div>
    </section>
  );
}
