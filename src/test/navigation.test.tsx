import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import { ScrollManager } from "@/components/ScrollManager";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

vi.mock("@/hooks/useAuth", () => ({
  useAuth: () => ({ user: null, loading: false }),
}));

vi.mock("@/hooks/useSiteContent", () => ({
  useSiteContent: (_key: string, defaults: unknown) => defaults,
}));

vi.mock("@/lib/branding", () => ({
  useBranding: () => ({
    siteName: "The Silver Gap",
    tagline: "Practical AI Training",
    email: "info@thesilvergap.com",
    phone: "(561) 916-5554",
    phoneHref: "tel:+15619165554",
  }),
}));

const scrollToSpy = vi.fn();
const scrollIntoViewSpy = vi.fn();

beforeEach(() => {
  scrollToSpy.mockReset();
  scrollIntoViewSpy.mockReset();
  vi.stubGlobal("scrollTo", scrollToSpy);
  Element.prototype.scrollIntoView = scrollIntoViewSpy;
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    cb(0);
    return 1;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function TestRoutes() {
  return (
    <>
      <ScrollManager />
      <nav>
        <Link to="/">Home</Link>
        <Link to="/#services">Services</Link>
        <Link to="/#curriculum">Curriculum</Link>
        <Link to="/training/chatgpt-mastery">Training</Link>
        <Link to="/training/chatgpt-mastery?view=slides">Slides Tab</Link>
        <Link to="/ai-starter-kit">Starter Kit</Link>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <section id="services">Services Section</section>
              <section id="curriculum">Curriculum Section</section>
            </div>
          }
        />
        <Route path="/training/:slug" element={<div>Training Page</div>} />
        <Route path="/ai-starter-kit" element={<div>Starter Kit Page</div>} />
      </Routes>
    </>
  );
}

describe("ScrollManager", () => {
  it("scrolls to top on cross-page route changes and handles hash anchors", () => {
    render(
      <MemoryRouter initialEntries={["/training/chatgpt-mastery"]}>
        <TestRoutes />
      </MemoryRouter>,
    );

    expect(scrollToSpy).not.toHaveBeenCalled();

    // Navigating to a new page without a hash resets scroll to top immediately.
    fireEvent.click(screen.getByRole("link", { name: "Starter Kit" }));
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);

    scrollToSpy.mockClear();

    // Navigating across pages to a hash anchor scrolls the target section into view.
    fireEvent.click(screen.getByRole("link", { name: "Curriculum" }));
    expect(scrollIntoViewSpy).toHaveBeenCalledTimes(1);
    expect(scrollIntoViewSpy).toHaveBeenLastCalledWith({ behavior: "auto", block: "start" });

    scrollIntoViewSpy.mockClear();

    // Clicking a same-page hash link scrolls smoothly, and re-clicking it still scrolls.
    fireEvent.click(screen.getByRole("link", { name: "Services" }));
    expect(scrollIntoViewSpy).toHaveBeenLastCalledWith({ behavior: "smooth", block: "start" });

    fireEvent.click(screen.getByRole("link", { name: "Services" }));
    expect(scrollIntoViewSpy).toHaveBeenCalledTimes(2);

    // Clicking Home from a hash URL clears hash and scrolls smoothly to top.
    fireEvent.click(screen.getByRole("link", { name: "Home" }));
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "smooth" });
  });

  it("preserves scroll position when only query params change on the same page", () => {
    render(
      <MemoryRouter initialEntries={["/training/chatgpt-mastery"]}>
        <TestRoutes />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("link", { name: "Slides Tab" }));
    expect(scrollToSpy).not.toHaveBeenCalled();
    expect(scrollIntoViewSpy).not.toHaveBeenCalled();
  });
});

describe("Header and Footer navigation links", () => {
  it("uses root-relative router links so section anchors work from subpages", () => {
    render(
      <MemoryRouter initialEntries={["/training/chatgpt-mastery"]}>
        <Header solid />
        <Footer />
      </MemoryRouter>,
    );

    const servicesLinks = screen.getAllByRole("link", { name: "Services" });
    expect(servicesLinks).toHaveLength(2);
    for (const link of servicesLinks) {
      expect(link).toHaveAttribute("href", "/#services");
    }

    expect(screen.getByRole("link", { name: "Curriculum" })).toHaveAttribute("href", "/#curriculum");
    expect(screen.getAllByRole("link", { name: "FAQ" })[0]).toHaveAttribute("href", "/#faq");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/#contact");
    expect(screen.getByRole("link", { name: "Get started" })).toHaveAttribute("href", "/#contact");
  });
});
