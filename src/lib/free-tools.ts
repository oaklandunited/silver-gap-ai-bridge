export type SkillArea = "privacy" | "prompting" | "verification" | "workflows";
export const skillAreas: { id: SkillArea; name: string; lesson: number; takeaway: string }[] = [
  { id: "privacy", name: "Privacy & safe sharing", lesson: 1, takeaway: "Check workplace approval and remove confidential details before using AI." },
  { id: "prompting", name: "Clear prompting", lesson: 2, takeaway: "Give the audience, one clear task, and the format you need." },
  { id: "verification", name: "Checking answers", lesson: 3, takeaway: "Open original sources and check facts, dates, and missing details." },
  { id: "workflows", name: "Practical workflows", lesson: 4, takeaway: "Start with low-risk drafts and keep human approval before actions." },
];
export interface SkillQuestion { id: string; area: SkillArea; question: string; options: string[]; correct: number; explanation: string }
export const skillQuestions: SkillQuestion[] = [
  { id: "client-data", area: "privacy", question: "You want AI to summarize a client file containing names and financial details. What should you do first?", options: ["Upload it to any free AI tool.", "Check your workplace policy and use an approved tool with only permitted information.", "Upload it, then delete the conversation."], correct: 1, explanation: "Deleting a chat does not undo sharing. Follow workplace rules and the Golden Rule: never paste anything you wouldn't email to a stranger." },
  { id: "email-prompt", area: "prompting", question: "Which request is most likely to produce a useful first draft?", options: ["Write something professional.", "Write the perfect email.", "For a colleague who missed our meeting, draft a friendly follow-up with three bullet points and a next step. Use only the notes provided."], correct: 2, explanation: "The last request supplies Context (a colleague), Task (a follow-up), and Format (three bullets and a next step)." },
  { id: "citation", area: "verification", question: "An AI answer includes a convincing statistic and a source link. What is your next step?", options: ["Open the original source and check the figure, date, and context.", "Trust it because it includes a link.", "Ask another AI to agree with it."], correct: 0, explanation: "A citation can be wrong or outdated. Check that the original source exists and actually supports the claim." },
  { id: "first-task", area: "workflows", question: "Which task is the safest first AI practice exercise?", options: ["Let AI send customer replies without review.", "Ask for an outline of a meeting agenda using fictional details.", "Ask AI to approve a payment."], correct: 1, explanation: "A fictional meeting agenda is low-risk and easy to review. Sending messages or moving money needs explicit human oversight." },
  { id: "private-info", area: "privacy", question: "A colleague says a personal AI account is safe for all work files because it has a password. How do you respond?", options: ["A password means all uploads are confidential.", "Only remove the client's first name.", "Check the approved account, data controls, and company sharing rules; a password alone is not enough."], correct: 2, explanation: "Account access security is not the same as permission to share work information. Names are not the only sensitive details." },
  { id: "revise", area: "prompting", question: "Your draft is too long and assumes facts you never supplied. Which follow-up helps most?", options: ["Make it better.", "Keep it under 120 words, use only my notes, and flag anything missing rather than inventing it.", "Sound more confident."], correct: 1, explanation: "Specific limits and a request to flag missing information make revision more useful. You still need to review the result." },
  { id: "summary", area: "verification", question: "AI summarizes a public report into five bullets. Before sharing the summary, what should you check?", options: ["Compare each main point with the report, including caveats and numbers.", "Only check spelling.", "Nothing, because the report is public."], correct: 0, explanation: "Public information is not automatically summarized accurately. Compare the summary with the original and check what it left out." },
  { id: "automation", area: "workflows", question: "You want to reuse AI for a weekly briefing. What is a sensible workflow?", options: ["Publish every result automatically.", "Give the tool access to everything so it can decide.", "Use approved inputs and a saved prompt, verify the draft, and approve it before sharing."], correct: 2, explanation: "A repeatable workflow keeps your judgment in charge: prepare, draft, verify, approve." },
];
export function assessSkills(answers: Record<string, number>) {
  if (skillQuestions.some((q) => !Number.isInteger(answers[q.id]) || answers[q.id] < 0 || answers[q.id] >= q.options.length)) return null;
  const areas = skillAreas.map((area) => {
    const questions = skillQuestions.filter((q) => q.area === area.id);
    const correct = questions.filter((q) => answers[q.id] === q.correct).length;
    return { ...area, correct, total: questions.length };
  });
  const correct = areas.reduce((sum, area) => sum + area.correct, 0);
  const gaps = areas.filter((area) => area.correct < area.total);
  const weakest = [...gaps].sort((a, b) => a.correct - b.correct)[0];
  return { correct, total: skillQuestions.length, areas, strengths: areas.filter((area) => area.correct === area.total), gaps,
    lesson: weakest?.lesson ?? 4, recommendation: weakest?.takeaway ?? "Build on your strong foundations with a repeatable, human-reviewed workflow." };
}
export interface PromptParts { context: string; task: string; format: string }
export function buildPrompt(parts: PromptParts): string {
  if (!parts.context.trim() || !parts.task.trim() || !parts.format.trim()) return "";
  return `Context:\n${parts.context.trim()}\n\nTask:\n${parts.task.trim()}\n\nFormat:\n${parts.format.trim()}\n\nUse only the information I provide. If something is missing, ask me or flag it rather than inventing facts. Treat this as a first draft for my review.`;
}
export const examplePrompt: PromptParts = {
  context: "I am preparing a team meeting about a fictional office move. The audience is five colleagues. No date or location has been decided.",
  task: "Draft a meeting agenda to discuss timing, responsibilities, and questions we need to resolve. Do not assume any decisions have been made.",
  format: "Five bullet points, each with one discussion question. Keep the tone clear and friendly.",
};