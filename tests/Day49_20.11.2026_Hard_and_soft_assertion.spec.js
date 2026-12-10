import { test, expect } from "@playwright/test";

test("Test1 Hard Assertion ", async () => {

    expect(5 + 5).toBe(10);
    expect(4 + 2).toBe(6);
    expect(10 + 2).toBe(11);
    expect(8 - 4).toBe(4);
});

test.only("Test2 soft Assertion ", async () => {

    expect.soft(5 + 5).toBe(10);
    expect.soft(4 + 2).toBe(6);
    expect.soft(8 - 4).toBe(4);
    expect.soft(10 + 2).toBe(11);
    expect.soft(8 - 4).toBe(4);
      
});