// Central prompt builder used by the server to generate training scenarios.
export function buildTrainingScenarioPrompt(incidentEmbedding: string, employeeEmbedding: string, policies: any) {
  // Clear, structured prompt for Gemini to produce a written training scenario.
  return `You are a world-class Cybersecurity Training Designer. Produce a single, focused training scenario in written format (not JSON) that an instructional designer can convert into a short video script.

INPUTS:
- Incident Embedding (context):\n${incidentEmbedding}\n
- Employee Embedding (context):\n${employeeEmbedding}\n
POLICIES (must be obeyed):
- Format: ${policies.format || 'Script'}
- Max Word Count: ${policies.maxWords || 180}
- Tone: ${policies.tone || 'professional and constructive'}
- Allow fear-based language: ${policies.allowFearLanguage ? 'YES' : 'NO'}
- Include policy citations: ${policies.allowPolicyLanguage ? 'YES' : 'NO'}
- Single learning objective only: ${policies.singleObjectiveOnly ? 'YES' : 'NO'}
- Require an action-oriented ending: ${policies.requireActionEnding ? 'YES' : 'NO'}
- Include checklist: ${policies.includeChecklist ? 'YES' : 'NO'}

TASK:
Write a concise, human-readable training scenario following this exact structure:
1) SCENE DESCRIPTION - 1 short paragraph setting the visual and organizational context.
2) SCRIPT - 6-8 short sentences of narration/dialogue. Keep names generic ("Employee", "Manager"). Use the specified tone. Make it feel personalized to the employee embedding and incident embedding. Focus on the single most important failure point.
3) KEY TAKEAWAYS - 2 short bullets with practical, actionable guidance.
4) [Optional] ACTION CHECKLIST - If the policies.includeChecklist is true, include a 3-item checklist with immediate steps the employee should take.

RESTRICTIONS and style rules:
- Do not invent technical details that are not supported by the embeddings; when uncertain, use cautious language ("likely", "appears to be").
- Avoid jargon where possible; keep sentences short and direct.
- Output only the scenario text (no explanations about how it was created).

OUTPUT:
Return the scenario exactly as plain text, suitable for copy/paste into an editor.
`;
}
