import "@testing-library/jest-dom/vitest";

// Stable Date formatting in chart helper tests across developer machines / CI.
process.env.TZ = "UTC";
