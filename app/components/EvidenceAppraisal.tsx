"use client";
import type { Row } from "@/lib/model";
import { evidenceAppraisalGaps } from "@/lib/evidence-appraisal";
export function EvidenceAppraisal({
  sources,
  onChange,
}: {
  sources: Row[];
  onChange: (rows: Row[]) => void;
}) {
  const set = (index: number, key: string, value: string) =>
    onChange(
      sources.map((source, i) =>
        i === index ? { ...source, [key]: value } : source,
      ),
    );
  return (
    <section className="evidence-appraisal">
      <h2>Decide What Each Source Can Support</h2>
      <p>
        For each source, compare the population, design, findings, and
        limitations with your program. A recent or peer-reviewed article can
        still be a poor fit. These are your review notes; the tool does not
        independently verify them.
      </p>
      {!sources.length ? (
        <p>Add a source to the evidence library above to start its review.</p>
      ) : (
        sources.map((source, index) => {
          const gaps = evidenceAppraisalGaps(source);
          return (
            <details key={index}>
              <summary>
                Source {index + 1}:{" "}
                {source["Article or report title"] || "Untitled Source"} ·{" "}
                {gaps.length
                  ? `${gaps.length} Review Prompts`
                  : "Review Notes Recorded"}
              </summary>
              <p>
                What kind of evidence is this, and what conclusions does that
                design support?
              </p>
              <label htmlFor={`design-${index}`}>Study Design</label>
              <select
                id={`design-${index}`}
                value={source["Study design"] || ""}
                onChange={(event) =>
                  set(index, "Study design", event.target.value)
                }
              >
                <option value="">Not Yet Checked</option>
                {[
                  "Systematic Review",
                  "Randomized Trial",
                  "Quasi-Experimental Study",
                  "Observational Study",
                  "Qualitative Study",
                  "Mixed Methods",
                  "Guideline Or Report",
                  "Other / Explain In Notes",
                ].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
              <label htmlFor={`population-${index}`}>
                Study Population And Setting
              </label>
              <textarea
                id={`population-${index}`}
                rows={3}
                value={source["Study population and setting"] || ""}
                onChange={(event) =>
                  set(index, "Study population and setting", event.target.value)
                }
                placeholder="Who and where were studied? How do they compare with your population and setting?"
              />
              <label htmlFor={`peer-${index}`}>
                Peer Review Status — Your Check
              </label>
              <select
                id={`peer-${index}`}
                value={source["Peer review status"] || "Not Yet Checked"}
                onChange={(event) =>
                  set(index, "Peer review status", event.target.value)
                }
              >
                {[
                  "Not Yet Checked",
                  "Confirmed From Journal Policy And Article Type",
                  "Not Peer Reviewed",
                  "Unclear",
                ].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
              <label htmlFor={`notice-${index}`}>
                Retraction Or Correction Notices — Your Check
              </label>
              <select
                id={`notice-${index}`}
                value={
                  source["Retraction / correction check"] || "Not Yet Checked"
                }
                onChange={(event) =>
                  set(
                    index,
                    "Retraction / correction check",
                    event.target.value,
                  )
                }
              >
                {[
                  "Not Yet Checked",
                  "Checked — No Notice Found",
                  "Notice Found",
                  "Unclear",
                ].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
              <label htmlFor={`verification-${index}`}>
                Where And When Did You Check?
              </label>
              <textarea
                id={`verification-${index}`}
                rows={2}
                value={source["Verification notes"] || ""}
                onChange={(event) =>
                  set(index, "Verification notes", event.target.value)
                }
                placeholder="Record the journal-policy link, article type, date checked, and any notice details."
              />
              {["Limitations", "Relevance"].map((key) => (
                <div key={key}>
                  <label htmlFor={`appraisal-${key}-${index}`}>
                    {key === "Limitations"
                      ? "What Can This Source Not Establish?"
                      : "What Does This Source Support In Your Program?"}
                  </label>
                  <textarea
                    id={`appraisal-${key}-${index}`}
                    rows={3}
                    value={source[key] || ""}
                    onChange={(event) => set(index, key, event.target.value)}
                  />
                </div>
              ))}
              {gaps.length > 0 && (
                <div className="appraisal-prompts">
                  <h3>Still To Consider</h3>
                  <ul>
                    {gaps.map((gap) => (
                      <li key={gap}>{gap}</li>
                    ))}
                  </ul>
                </div>
              )}
              <p>
                Notes are saved with this source and included in your full
                program plan and restore backup. Recorded checks are not a
                quality certification.
              </p>
            </details>
          );
        })
      )}
    </section>
  );
}
