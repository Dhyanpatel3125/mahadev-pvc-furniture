import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Route as ContactRoute } from "@/routes/contact";
import { ADDRESS, EMAIL, PHONE } from "@/lib/site";

vi.mock("@tanstack/react-router", async () => {
  const actual =
    await vi.importActual<typeof import("@tanstack/react-router")>("@tanstack/react-router");
  return {
    ...actual,
    createFileRoute: () => (opts: { component: React.ComponentType }) => ({
      ...opts,
      useSearch: () => ({}),
    }),
    Link: ({
      children,
      to,
      hash,
      activeProps: _activeProps,
      ...rest
    }: {
      children: React.ReactNode;
      to: string;
      hash?: string;
      activeProps?: unknown;
      className?: string;
    }) => (
      <a href={hash ? `${to}#${hash}` : to} {...rest}>
        {children}
      </a>
    ),
  };
});

describe("Contact page form & studio info", () => {
  it("renders Name, Email, Phone, Message fields, WhatsApp contact, and studio location", () => {
    const Contact = (ContactRoute as unknown as { component: React.ComponentType }).component;
    render(<Contact />);

    expect(screen.getByLabelText(/Your Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Message/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Send Enquiry/i })).toBeInTheDocument();
    expect(screen.getAllByText(ADDRESS).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(PHONE).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(EMAIL).length).toBeGreaterThanOrEqual(1);
  });

  it("shows validation errors when submitted empty and opens WhatsApp when valid", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    const Contact = (ContactRoute as unknown as { component: React.ComponentType }).component;
    render(<Contact />);

    fireEvent.click(screen.getByRole("button", { name: /Send Enquiry/i }));
    expect(screen.getByText("Please enter your name")).toBeInTheDocument();
    expect(screen.getByText("Please enter a valid email address")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Your Name/i), {
      target: { value: "Aarav Patel" },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "aarav@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: "+91 9876543210" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: "Interested in the Walnut Dining Table" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send Enquiry/i }));
    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(openSpy.mock.calls[0]?.[0]).toContain("wa.me/919998752458");
    expect(openSpy.mock.calls[0]?.[0]).toContain("aarav%40example.com");
    openSpy.mockRestore();
  });
});
