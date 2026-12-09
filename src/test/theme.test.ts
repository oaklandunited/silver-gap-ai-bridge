import { afterEach, describe, expect, it } from "vitest";
import { applyTheme, resetAppliedTheme, themeFallbacks } from "@/lib/theme";

afterEach(() => resetAppliedTheme());

describe("owner font choices", () => {
  it("applies Source Serif 4 as the headline font without substituting it", () => {
    applyTheme({ ...themeFallbacks, serif_font: "Source Serif 4" });
    const headline = document.createElement("h1");
    document.body.appendChild(headline);
    expect(getComputedStyle(headline).fontFamily).toBe('"Source Serif 4", system-ui, sans-serif');
    headline.remove();
    const stylesheet = document.getElementById("sg-theme-fonts") as HTMLLinkElement | null;
    expect(stylesheet?.href).toContain("family=Source+Serif+4:");
  });

  it("applies DM Sans as the body font without substituting it", () => {
    applyTheme({ ...themeFallbacks, sans_font: "DM Sans" });
    expect(getComputedStyle(document.body).fontFamily).toBe('"DM Sans", system-ui, sans-serif');
    const stylesheet = document.getElementById("sg-theme-fonts") as HTMLLinkElement | null;
    expect(stylesheet?.href).toContain("family=DM+Sans:");
  });

  it("keeps Schibsted Grotesk as the fallback for unspecified fonts", () => {
    applyTheme({ serif_font: "Lora" });
    expect(getComputedStyle(document.body).fontFamily).toBe('"Schibsted Grotesk", system-ui, sans-serif');
  });
});