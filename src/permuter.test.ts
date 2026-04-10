import Permuter from "./permuter";

const LEFT = "HXUCZVAMDSLKPEFJRIGTWOBNYQ";
const RIGHT = "PTLNBQDEOYSFAVZKGJRIHWXUMC";

describe("Permuter", () => {
  it("#permuteLeft permutes the left alpahbet on Letter A", () => {
    const permuted = "PFJRIGTWOBNYQEHXUCZVAMDSLK";

    const permuter = new Permuter({
      index: 12,
      left: LEFT,
      right: RIGHT,
    });

    expect(permuter.permuteLeft()).toEqual(permuted);
  });
  it("#permuteRight permutes the right alpahbet", () => {
    const permuted = "VZGJRIHWXUMCPKTLNBQDEOYSFA";

    const permuter = new Permuter({
      index: 12,
      left: LEFT,
      right: RIGHT,
    });

    expect(permuter.permuteRight()).toEqual(permuted);
  });
});
