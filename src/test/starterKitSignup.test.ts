import { describe, expect, it } from "vitest";
import { starterKitSignupSchema } from "../../supabase/functions/starter-kit-signup/validation";

const valid = { name: "Guide Test", email: "guide@example.com", submissionId: "6e4c1ea1-3c71-4d32-8575-7776d64675f9" };
describe("Starter Kit signup", () => {
  it("requires a name before saving the signup", () => {
    expect(starterKitSignupSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
  });
  it("requires a valid email for the guide receipt", () => {
    expect(starterKitSignupSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("does not allow the browser to choose a template or download destination", () => {
    expect(starterKitSignupSchema.safeParse({ ...valid, template: "arbitrary", url: "https://example.com" }).success).toBe(false);
  });
});