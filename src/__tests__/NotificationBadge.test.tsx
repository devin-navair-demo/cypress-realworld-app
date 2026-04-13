import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import NotificationBadge from "../components/NotificationBadge";

describe("NotificationBadge", () => {
  it("should render the bell icon without a visible badge number when notificationCount is 0", () => {
    const { container } = render(<NotificationBadge notificationCount={0} />);
    const svgIcon = container.querySelector("svg[data-testid='NotificationsIcon']");
    expect(svgIcon).not.toBeNull();
    const badge = container.querySelector(".MuiBadge-badge");
    expect(badge).not.toBeNull();
    expect(badge!.classList.contains("MuiBadge-invisible")).toBe(true);
  });

  it("should display the badge with the correct count for 1 notification", () => {
    render(<NotificationBadge notificationCount={1} />);
    expect(screen.getByText("1")).toBeDefined();
  });

  it("should display the badge with the correct count for multiple notifications", () => {
    render(<NotificationBadge notificationCount={5} />);
    expect(screen.getByText("5")).toBeDefined();
  });

  it("should display the badge with a large count", () => {
    render(<NotificationBadge notificationCount={99} />);
    expect(screen.getByText("99")).toBeDefined();
  });

  it("should include the data-test attribute for test targeting", () => {
    const { container } = render(<NotificationBadge notificationCount={3} />);
    const badge = container.querySelector("[data-test='nav-top-notifications-count']");
    expect(badge).not.toBeNull();
  });

  it("should include the data-test attribute even when count is 0", () => {
    const { container } = render(<NotificationBadge notificationCount={0} />);
    const badge = container.querySelector("[data-test='nav-top-notifications-count']");
    expect(badge).not.toBeNull();
  });

  it("should render the NotificationsIcon when count is greater than 0", () => {
    const { container } = render(<NotificationBadge notificationCount={2} />);
    const svgIcon = container.querySelector("svg[data-testid='NotificationsIcon']");
    expect(svgIcon).not.toBeNull();
  });
});
