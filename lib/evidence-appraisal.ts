import type { Row } from "./model";
export function evidenceAppraisalGaps(row: Row): string[] {
  const gaps: string[] = [];
  if (!row["Study design"]?.trim()) gaps.push("Identify the study design.");
  if (!row["Study population and setting"]?.trim())
    gaps.push("Compare the study population and setting with your program.");
  if (!row.Limitations?.trim())
    gaps.push("Record limitations and what the source cannot establish.");
  if (!row.Relevance?.trim())
    gaps.push("Explain what this source supports in your plan.");
  if (
    !row["Peer review status"] ||
    row["Peer review status"] === "Not Yet Checked"
  )
    gaps.push(
      "Check the journal policy and article type for peer-review status.",
    );
  else if (!row["Verification notes"]?.trim())
    gaps.push("Record where and when you checked the publication status.");
  if (
    !row["Retraction / correction check"] ||
    row["Retraction / correction check"] === "Not Yet Checked"
  )
    gaps.push("Check the article record for retraction or correction notices.");
  if (row["Peer review status"] === "Unclear")
    gaps.push(
      "Keep peer-review status uncertain until the journal policy and article type resolve it.",
    );
  if (row["Retraction / correction check"] === "Unclear")
    gaps.push(
      "Record the uncertainty about publication notices before relying on this source.",
    );
  if (row["Peer review status"] === "Not Peer Reviewed")
    gaps.push(
      "Describe this as a non-peer-reviewed source and justify its role.",
    );
  if (row["Retraction / correction check"] === "Notice Found")
    gaps.push(
      "Read the notice and explain its effect before relying on this source.",
    );
  return gaps;
}
