import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Footer from "./Footer";

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("Footer Component", () => {
  it("should render without crashing", () => {
    renderWithRouter(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("should display the correct copyright text", () => {
    renderWithRouter(<Footer />);
    expect(screen.getByText(/© 2026 Stamp Collection/i)).toBeInTheDocument();
  });

  it("should have links to Privacy Policy, Terms, and Contact", () => {
    renderWithRouter(<Footer />);
    expect(screen.getByText(/Privacy Policy/i)).toBeInTheDocument();
    expect(screen.getByText(/Terms of Service/i)).toBeInTheDocument();
    expect(screen.getByText(/Contact/i)).toBeInTheDocument();
  });

  it("should be responsive (has flex-col on mobile and md:flex-row)", () => {
    const { container } = renderWithRouter(<Footer />);
    const flexContainer = container.querySelector(".flex");
    expect(flexContainer).toHaveClass("flex-col");
    expect(flexContainer).toHaveClass("md:flex-row");
  });
});
