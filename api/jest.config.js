module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testRegex: ".*\\.spec\\.ts$",
  moduleFileExtensions: ["js", "json", "ts"],
  rootDir: ".",
  testPathIgnorePatterns: ["/node_modules/", "/dist/"],
};
