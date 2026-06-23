"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Permuter {
    constructor(obj) {
        this.rotateToZenith = (s, index = this.index) => s.slice(index) + s.slice(0, index);
        this.permute = () => ({ left: this.permuteLeft(), right: this.permuteRight() });
        this.permuteLeft = () => {
            const rotated = this.rotateToZenith(this.left);
            let ss = "";
            ss += rotated[0];
            ss += rotated.slice(2, 14);
            ss += rotated[1];
            ss += rotated.slice(14);
            return ss;
        };
        this.permuteRight = () => {
            const rotated = this.rotateToZenith(this.rotateToZenith(this.right, 1));
            let ss = "";
            ss += rotated.slice(0, 2);
            ss += rotated.slice(3, 14);
            ss += rotated[2];
            ss += rotated.slice(14);
            return ss;
        };
        const { index, left, right } = obj;
        this.left = left;
        this.right = right;
        this.index = index;
    }
}
exports.default = Permuter;
