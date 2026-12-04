import { describe, expect, it } from "vitest";
import { assessSkills, buildPrompt, examplePrompt, skillQuestions } from "@/lib/free-tools";
import { trainingCourses } from "@/data/trainingCourses";

const allCorrect = Object.fromEntries(skillQuestions.map((q) => [q.id, q.correct]));
describe("AI Skills Check", () => {
  it("requires all practical scenarios before producing results", () => {
    expect(assessSkills({})).toBeNull();
    expect(assessSkills({ ...allCorrect, "client-data": -1 })).toBeNull();
  });
  it("reports strengths for correct answers and workflow practice when all are correct", () => {
    const result = assessSkills(allCorrect);
    expect(result?.correct).toBe(8);
    expect(result?.strengths).toHaveLength(4);
    expect(result?.gaps).toHaveLength(0);
    expect(result?.lesson).toBe(4);
  });
  it("identifies privacy gaps and recommends the safe setup lesson immediately", () => {
    const result = assessSkills({ ...allCorrect, "client-data": 0, "private-info": 0 });
    expect(result?.correct).toBe(6);
    expect(result?.gaps.map((a) => a.id)).toEqual(["privacy"]);
    expect(result?.strengths.map((a) => a.id)).toEqual(["prompting", "verification", "workflows"]);
    expect(result?.lesson).toBe(1);
  });
  it("recommends the prompt formula lesson for prompting gaps", () => {
    const result = assessSkills({ ...allCorrect, "email-prompt": 0, "revise": 0 });
    expect(result?.lesson).toBe(2);
    expect(trainingCourses.find((c) => c.slug === "chatgpt-mastery")?.lessons[(result?.lesson ?? 1) - 1].title).toBe("The Context + Task + Format formula");
  });
});
describe("Context + Task + Format builder", () => {
  it("assembles all three user inputs locally in the requested order", () => {
    const prompt = buildPrompt({ context: " Team meeting ", task: " Draft agenda ", format: " Three bullets " });
    expect(prompt).toContain("Context:\nTeam meeting\n\nTask:\nDraft agenda\n\nFormat:\nThree bullets");
    expect(buildPrompt(examplePrompt)).toContain(examplePrompt.context);
  });
  it("does not generate an incomplete prompt", () => {
    expect(buildPrompt({ context: "Audience", task: "Draft", format: "  " })).toBe("");
  });
});