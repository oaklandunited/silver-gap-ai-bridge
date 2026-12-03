import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
const api = vi.hoisted(() => ({ details: vi.fn(), approve: vi.fn(), deny: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: {
  getSession: async () => ({ data: { session: { user: { email: "owner@example.com" } } } }),
  oauth: { getAuthorizationDetails: api.details, approveAuthorization: api.approve, denyAuthorization: api.deny },
} } }));
import OAuthConsent from "../pages/OAuthConsent";
afterEach(() => { cleanup(); vi.clearAllMocks(); });
const mount = (path = "/.lovable/oauth/consent?authorization_id=example") => render(<MemoryRouter initialEntries={[path]}><OAuthConsent /></MemoryRouter>);
describe("assistant consent decisions", () => {
  it("rejects missing authorization requests", async () => { mount("/.lovable/oauth/consent"); expect(await screen.findByRole("alert")).toHaveTextContent("missing or has expired"); expect(api.details).not.toHaveBeenCalled(); });
  it("shows expired or provider-failed requests", async () => { api.details.mockResolvedValue({ data: null, error: { message: "expired" } }); mount(); expect(await screen.findByRole("alert")).toHaveTextContent("could not be loaded"); });
  it.each([true, false])("keeps a failed %s decision retryable", async approve => {
    api.details.mockResolvedValue({ data: { client: { name: "Test Assistant" }, scopes: ["openid", "email", "profile"] }, error: null });
    api.approve.mockResolvedValue({ data: null, error: { message: "failed" } }); api.deny.mockResolvedValue({ data: null, error: { message: "failed" } });
    mount(); const button = await screen.findByRole("button", { name: approve ? "Approve" : "Cancel connection" });
    fireEvent.click(button); await waitFor(() => expect(approve ? api.approve : api.deny).toHaveBeenCalledWith("example"));
    expect(await screen.findByRole("alert")).toHaveTextContent(approve ? "Could not approve" : "Could not cancel");
    expect(button).toBeEnabled();
  });
});
