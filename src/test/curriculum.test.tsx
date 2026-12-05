import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CurriculumSection from "@/components/CurriculumSection";
import { getCourse, trainingCourses } from "@/data/trainingCourses";

afterEach(cleanup);

describe("training curriculum", () => {
  it("includes OpenAI, Claude, Perplexity, Microsoft Copilot, Google Gemini, and Apple Intelligence", () => {
    const slugs = trainingCourses.map((c) => c.slug);
    expect(slugs).toEqual([
      "chatgpt-mastery",
      "anthropic-claude",
      "perplexity-research",
      "microsoft-copilot",
      "google-gemini",
      "apple-intelligence",
    ]);

    const providers = trainingCourses.map((c) => c.provider);
    expect(providers).toEqual(["OpenAI", "Anthropic", "Perplexity", "Microsoft", "Google", "Apple"]);

    for (const course of trainingCourses) {
      expect(getCourse(course.slug)).toBe(course);
      expect(course.name.length).toBeGreaterThan(0);
      expect(course.summary.length).toBeGreaterThan(0);
      expect(course.audience.length).toBeGreaterThan(0);
      expect(course.lessons.length).toBeGreaterThanOrEqual(4);
      for (const lesson of course.lessons) {
        expect(lesson.title.length).toBeGreaterThan(0);
        expect(lesson.objectives.length).toBeGreaterThan(0);
        expect(lesson.videoChapters.length).toBeGreaterThan(0);
        expect(lesson.slides.length).toBeGreaterThan(0);
        expect(lesson.plan.length).toBeGreaterThan(0);
        expect(lesson.exercise.length).toBeGreaterThan(0);
      }
    }
    expect(getCourse("nonexistent")).toBeUndefined();
  });

  it("covers modern 2026 capabilities for every platform", () => {
    const textFor = (slug: string) => JSON.stringify(getCourse(slug));
    expect(textFor("chatgpt-mastery")).toMatch(/Canvas.*Deep Research.*Operator.*Codex Sites/s);
    expect(textFor("anthropic-claude")).toMatch(/Artifacts.*Claude Projects.*Cowork.*MCP/s);
    expect(textFor("perplexity-research")).toMatch(/Spaces.*Labs.*Deep Research.*Comet/s);
    expect(textFor("microsoft-copilot")).toMatch(/Copilot Pages.*Analyst.*Researcher.*Copilot Studio/s);
    expect(textFor("google-gemini")).toMatch(/Canvas.*NotebookLM.*Deep Research.*Gems/s);
    expect(textFor("apple-intelligence")).toMatch(/Private Cloud Compute.*Writing Tools.*Visual Intelligence.*ChatGPT/s);
  });

  it("renders every major platform course in CurriculumSection", () => {
    render(
      <MemoryRouter>
        <CurriculumSection />
      </MemoryRouter>,
    );

    expect(screen.getByText("OpenAI")).toBeInTheDocument();
    expect(screen.getByText("Anthropic")).toBeInTheDocument();
    expect(screen.getByText("Perplexity")).toBeInTheDocument();
    expect(screen.getByText("Microsoft")).toBeInTheDocument();
    expect(screen.getByText("Google")).toBeInTheDocument();
    expect(screen.getByText("Apple")).toBeInTheDocument();

    for (const course of trainingCourses) {
      const link = screen.getByRole("link", { name: new RegExp(course.name) });
      expect(link).toHaveAttribute("href", `/training/${course.slug}`);
    }
  });
});
