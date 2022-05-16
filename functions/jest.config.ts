import path from "path";
const rootDirectory = path.resolve(__dirname);

export default {
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageProvider: "v8",
  coverageThreshold: {
    global: {
      branches: 60,
      function: 80,
      lines: 80,
      statements: 80,
    },
  },
  globals: {
    "ts-jest": {
      tsconfig: path.resolve(__dirname, "tsconfig.json"),
    },
  },
  moduleDirectories: ["node_modules"],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  moduleNameMapper: {
    "@server(.*)$": `${rootDirectory}/src$1`,
    "@controllers(.*)$": `${rootDirectory}/src/controllers$1`,
    "@models(.*)$": `${rootDirectory}/src/models$1`,
    "@services(.*)$": `${rootDirectory}/src/services$1`,
    "@middlewares(.*)$": `${rootDirectory}/src/middlewares$1`,
    "@validations(.*)$": `${rootDirectory}/src/validations$1`,
    "@types(.*)$": `${rootDirectory}/src/types$1`,
    "@config(.*)$": `${rootDirectory}/src/config$1`,
    "@tests(.*)$": `${rootDirectory}/__tests__$1`,
    "@helper(.*)$": `${rootDirectory}/src/helper$1`,
  },
  reporters: [
    "default",
    [
      path.resolve(__dirname, "node_modules", "jest-html-reporter"),
      {
        pageTitle: "Test Report",
        outputPath: "coverage/test-report.html",
      },
    ],
  ],
  rootDir: rootDirectory,
  roots: [rootDirectory],
  setupFiles: ["dotenv/config"],
  setupFilesAfterEnv: [`${rootDirectory}/__tests__/setup.ts`],
  testPathIgnorePatterns: [
    "/node_modules/",
    "<rootDir>/build",
    `${rootDirectory}/__tests__/setup.ts`,
    `${rootDirectory}/__tests__/fixtures/`,
    `${rootDirectory}/__tests__/helper/`,
  ],
  transform: {
    "^.+\\.ts$": "ts-jest",
  },
  testRegex: ["((/__tests__/.*)|(\\.|/)(test|spec))\\.tsx?$"],
  testEnvironment: "node",
  testResultsProcessor: "jest-sonar-reporter",
  coveragePathIgnorePatterns: ["/node_modules/", "<rootDir>/build", "/__test__/"],
  coverageReporters: ["html", "text", "text-summary","lcov","cobertura"],
};
