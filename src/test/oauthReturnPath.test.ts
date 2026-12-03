import { describe, expect, it } from "vitest";
import { oauthReturnPath } from "../lib/oauth-return-path";
describe("assistant consent login return", () => {
  it("preserves consent parameters and fragments", () => { expect(oauthReturnPath("/.lovable/oauth/consent?authorization_id=example#decision")).toBe("/.lovable/oauth/consent?authorization_id=example#decision"); });
  it.each(["//outside.invalid", "/\\outside.invalid", "https://outside.invalid", "/auth\n"])("rejects unsafe return %s", value => { expect(oauthReturnPath(value)).toBe("/"); });
});
