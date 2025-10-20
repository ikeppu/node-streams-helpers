/*
 * For a detailed explanation regarding each configuration property, visit:
 * https:
 */

export default {
  collectCoverage: true,
  clearMocks: true,
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov"],
  coverageProvider: "v8",
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};
