import type { Scenario } from "./types";

/** Explicit layout placeholders only. Never used as production scenario content. */
export function infrastructurePreview(source: Scenario): Scenario {
  const preview = structuredClone(source);
  preview.revision = "infrastructure-preview-v1";
  preview.status = "ready";
  preview.introduction = [
    "This is an infrastructure preview. The finalized narrative has not been loaded.",
    "You will take the role of a health promotion practitioner working with college students at Alvin College in Portland, Oregon. The initiative focuses on physical activity.",
  ];
  const characterIds = Object.keys(preview.characters);
  for (const screen of Object.values(preview.screens)) {
    delete screen.continuation;
    delete screen.afterFindings;
    screen.title = "Decision layout preview";
    screen.time = "Semester timeline";
    screen.narrative = [
      {
        text: "The current situation will appear here when the authored narrative is added.",
      },
    ];
    screen.dialogue = [
      {
        characterId: characterIds[(screen.level - 1) % characterIds.length],
        format:
          screen.level % 4 === 1
            ? "email"
            : screen.level % 4 === 2
              ? "text-message"
              : "conversation",
        ...(screen.level % 4 === 1 ? { subject: "Email subject preview" } : {}),
        lines: [{ text: "Character dialogue will appear here." }],
      },
    ];
    screen.prompt =
      "Select a response to preview the insight and Continue interaction.";
    screen.responses.forEach((response, index) => {
      delete response.consequence;
      delete response.insightVariants;
      response.label = `Response option ${index + 1}`;
      response.insight =
        "The educational insight for your selected response will appear here.";
    });
    if (screen.evaluationFindings) {
      screen.evaluationFindings.process = [
        { text: "Process evaluation findings will appear here." },
      ];
      screen.evaluationFindings["participant-experiences"] = [
        { text: "Participant experience findings will appear here." },
      ];
      screen.evaluationFindings["behavioral-outcome"] = [
        { text: "Behavioral outcome findings will appear here." },
      ];
      screen.evaluationFindings["theory-based"] = [
        { text: "Theory-based evaluation findings will appear here." },
      ];
    }
  }
  return preview;
}
