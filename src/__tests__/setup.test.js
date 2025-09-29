// Simple test to verify Jest setup is working
describe("Jest Configuration", () => {
  test("should run tests successfully", () => {
    expect(true).toBe(true);
  });

  test("should handle basic arithmetic", () => {
    expect(1 + 1).toBe(2);
  });

  test("should have Jest globals available", () => {
    expect(typeof describe).toBe("function");
    expect(typeof it).toBe("function");
    expect(typeof test).toBe("function");
    expect(typeof expect).toBe("function");
  });
});
