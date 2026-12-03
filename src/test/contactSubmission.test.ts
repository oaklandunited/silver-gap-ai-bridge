import { describe, expect, it } from "vitest";
import { saveAndNotifyContact } from "../../supabase/functions/send-contact-email/workflow";

describe("contact message storage and notification", () => {
  it("saves each message before emailing the owner", async () => {
    const actions: string[] = [];
    const result = await saveAndNotifyContact(async () => { actions.push("saved"); }, async () => { actions.push("emailed"); return true; });
    expect(actions).toEqual(["saved", "emailed"]);
    expect(result).toEqual({ ok: true, sent: true });
  });
  it("keeps a saved message successful when email fails", async () => {
    let saved = false;
    const result = await saveAndNotifyContact(async () => { saved = true; }, async () => { throw new Error("email unavailable"); });
    expect(saved).toBe(true);
    expect(result).toEqual({ ok: true, sent: false });
  });
  it("does not email or show success when saving fails", async () => {
    let emailed = false;
    await expect(saveAndNotifyContact(async () => { throw new Error("save failed"); }, async () => { emailed = true; return true; })).rejects.toThrow("save failed");
    expect(emailed).toBe(false);
  });
});