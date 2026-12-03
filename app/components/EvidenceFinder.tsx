"use client";

import type { Project } from "@/lib/model";
import {
  evidenceDateRange,
  evidenceSearchFields,
  programSearchTerms,
  pubmedQuery,
  pubmedUrl,
  readEvidenceSearch,
  type EvidenceSearch,
} from "@/lib/evidence-search";

export function EvidenceFinder({
  project,
  onChange,
}: {
  project: Project;
  onChange: (fields: Record<string, string>) => void;
}) {
  const search = readEvidenceSearch(project);
  const dates = evidenceDateRange();
  const query = pubmedQuery(search);
  const url = pubmedUrl(search);
  const change = (patch: Partial<EvidenceSearch>) =>
    onChange(evidenceSearchFields({ ...search, ...patch }));

  return (
    <section
      className="evidence-finder"
      aria-labelledby="evidence-finder-title"
    >
      <span className="eyebrow">START YOUR EVIDENCE SEARCH</span>
      <h2 id="evidence-finder-title">Find Articles In PubMed</h2>
      <p>
        Start with your program topic. Edit the terms, then open a ready-made
        PubMed search.
      </p>
      <label htmlFor="evidence-topic">Health Topic Or Search Terms</label>
      <textarea
        id="evidence-topic"
        rows={3}
        value={search.topic}
        onChange={(event) => change({ topic: event.target.value })}
        placeholder="For example: physical activity OR exercise"
        aria-describedby="evidence-topic-help"
      />
      <div className="evidence-search-tools">
        <button
          type="button"
          onClick={() => change(programSearchTerms(project))}
        >
          Use Program Topic And Population
        </button>
      </div>
      <p id="evidence-topic-help" className="evidence-help">
        Common preset topics include related search terms. You can change or
        remove any of them.
      </p>
      <label className="evidence-checkbox">
        <input
          type="checkbox"
          checked={search.includePopulation}
          onChange={(event) =>
            change({ includePopulation: event.target.checked })
          }
        />
        Narrow To A Population
      </label>
      {search.includePopulation && (
        <>
          <label htmlFor="evidence-population">Population Search Terms</label>
          <input
            id="evidence-population"
            value={search.population}
            onChange={(event) => change({ population: event.target.value })}
            placeholder="For example: college students OR university students"
          />
          <p className="evidence-help">
            If you find too few papers, try turning this off or using a broader
            population.
          </p>
        </>
      )}
      <label htmlFor="evidence-dates">Publication Dates</label>
      <select
        id="evidence-dates"
        value={search.dateRange}
        onChange={(event) =>
          change({ dateRange: event.target.value === "all" ? "all" : "recent" })
        }
      >
        <option value="recent">Last Five Years (Default)</option>
        <option value="all">All Dates</option>
      </select>
      <p className="evidence-help">
        {search.dateRange === "recent"
          ? `Publication-date range: ${dates.from} through ${dates.through}.`
          : "All publication dates are included."}{" "}
        Broaden to All Dates when you need foundational work or find too few
        results. Recency does not establish quality.
      </p>
      <div className="evidence-search-grid">
        <div>
          <label htmlFor="evidence-keywords">
            Additional Keywords (Optional)
          </label>
          <input
            id="evidence-keywords"
            value={search.keywords}
            onChange={(event) => change({ keywords: event.target.value })}
            placeholder="For example: peer support"
          />
        </div>
        <div>
          <label htmlFor="evidence-article-type">Article Type</label>
          <select
            id="evidence-article-type"
            value={search.articleType}
            onChange={(event) =>
              change({
                articleType:
                  event.target.value === "systematic" ? "systematic" : "all",
              })
            }
          >
            <option value="all">All Articles</option>
            <option value="systematic">Systematic Reviews</option>
          </select>
        </div>
      </div>
      <div className="evidence-query">
        <strong>Your PubMed Search</strong>
        <p>{query || "Enter a health topic to build your search."}</p>
      </div>
      <p className="evidence-help">
        Clicking Search PubMed sends only the search terms shown above to PubMed
        in a new tab. Nothing is searched while you type. Use general research
        terms rather than private personal details.
      </p>
      <div className="evidence-search-actions">
        {url ? (
          <a
            className="btn primary"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Search PubMed (New Tab)
          </a>
        ) : (
          <button className="btn primary" type="button" disabled>
            Enter A Topic To Search
          </button>
        )}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/help/"
          target="_blank"
          rel="noopener noreferrer"
        >
          PubMed Search Help (New Tab)
        </a>
      </div>
      <p className="evidence-help">
        PubMed indexing and the date filter do not confirm an article’s
        peer-review status. Check the article type and the journal’s policy, and
        record that check below.{" "}
        <a
          href="https://support.nlm.nih.gov/knowledgebase/article/KA-04151/en-us"
          target="_blank"
          rel="noopener noreferrer"
        >
          NLM Guidance (New Tab)
        </a>
      </p>
      <div className="evidence-next">
        <h3>Bring A Useful Article Back To Your Plan</h3>
        <p>
          Open an article and use PubMed’s Cite button for its citation details.
          Add the title and link to your evidence library below, then record
          what you learned and its limitations. Full text may require library
          access.
        </p>
        <p>
          Search results are not automatically reviewed or added to your plan.
        </p>
      </div>
    </section>
  );
}
