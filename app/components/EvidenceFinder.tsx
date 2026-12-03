"use client";
const resources = [
  { name: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", logo: "pubmed" },
  { name: "EMBASE", url: "https://www.embase.com/", logo: "embase" },
  { name: "JoVE", url: "https://www.jove.com/", logo: "jove" },
  { name: "MEDLINE (Ovid)", url: "https://ovidsp.ovid.com/", logo: "ovid" },
] as const;
export function EvidenceFinder() {
  return (
    <section className="evidence-resources" aria-label="Research resources">
      <div className="evidence-resource-grid">
        {resources.map((resource) => (
          <a
            key={resource.name}
            className="evidence-resource-tile"
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${resource.name} (opens in a new tab)`}
          >
            <img
              src={`/resource-logos/${resource.logo}.svg`}
              width={36}
              height={36}
              alt=""
              aria-hidden="true"
            />
            <span>{resource.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
