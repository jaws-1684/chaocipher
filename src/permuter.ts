interface PermuterIterface {
  left: string;
  right: string;
  index: number;
}

export default class Permuter {
  index: number;
  left: string;
  right: string;

  constructor(obj: PermuterIterface) {
    const { index, left, right } = obj;
    this.left = left;
    this.right = right;
    this.index = index;
  }
  rotateToZenith = (s: string, index = this.index) =>
    s.slice(index) + s.slice(0, index);
  permute = () => ({ left: this.permuteLeft(), right: this.permuteRight() });

  permuteLeft = () => {
    const rotated = this.rotateToZenith(this.left);
    let ss = "";
    ss += rotated[0];
    ss += rotated.slice(2, 14);
    ss += rotated[1];
    ss += rotated.slice(14);
    return ss;
  };

  permuteRight = () => {
    const rotated = this.rotateToZenith(this.rotateToZenith(this.right, 1));
    let ss = "";
    ss += rotated.slice(0, 2);
    ss += rotated.slice(3, 14);
    ss += rotated[2];
    ss += rotated.slice(14);
    return ss;
  };
}
