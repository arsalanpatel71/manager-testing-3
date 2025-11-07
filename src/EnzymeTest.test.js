import EnzymeTest from "./EnzymeTest";
import { shallow } from "enzyme";

configure({ adapter: new Adapter() });

describe("my first enzyme test case", () => {
  test("first test case", () => {
    let data = shallow(<EnzymeTest />);
    expect(data.exists(".h1model")).toBe(true);
  });
});
