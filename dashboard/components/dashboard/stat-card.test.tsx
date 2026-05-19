import { render, screen } from "@testing-library/react";
import { BarChart3 } from "lucide-react";
import { describe, expect, it } from "vitest";
import { StatCard } from "@/components/dashboard/stat-card";

describe("StatCard", () => {
  it("renders title, value, and optional subtitle", () => {
    render(
      <StatCard
        title="Total days analyzed"
        value="5,378"
        subtitle="Aligned sessions"
        icon={BarChart3}
        accent="blue"
      />,
    );

    expect(screen.getByText("Total days analyzed")).toBeInTheDocument();
    expect(screen.getByText("5,378")).toBeInTheDocument();
    expect(screen.getByText("Aligned sessions")).toBeInTheDocument();
  });
});
