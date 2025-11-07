import sum from "./SumTesting";

test("my first test case", () => {
  let data = 12;
  expect(sum(1, 2)).toBe(3);
});

describe("test the SumTesting Page", () => {
  test("my secong test case", () => {
    expect(sum(1, 3)).toBe(4);
  });

  it("my third test case", () => {
    expect(sum(1, 3)).not.toBe(3);
  });

  test("my fourth test case", () => {
    let data = { name: "a" };
    expect(data).toEqual({ name: "a" });
  });
});

// we can use it and test keyword
// it("my second test", () => {
//   let data = 10;
//   expect(data).toBe(10);
// });
