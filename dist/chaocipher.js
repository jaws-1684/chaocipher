"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const permuter_1 = __importDefault(require("./permuter"));
class Chaocipher {
    constructor({ text = "", left = "HXUCZVAMDSLKPEFJRIGTWOBNYQ", right = "PTLNBQDEOYSFAVZKGJRIHWXUMC", permuter = permuter_1.default, }) {
        this.permute = (idx) => {
            const { right, left } = new this.permuter({
                index: idx,
                left: this.left,
                right: this.right,
            }).permute();
            this.left = left;
            this.right = right;
        };
        this.encodeLetter = (char) => this.encodeDecode(this.right, this.left, char);
        this.decodeLetter = (char) => this.encodeDecode(this.left, this.right, char);
        this.decode = () => this.join((ch) => this.decodeLetter(ch));
        this.encode = () => this.join((ch) => this.encodeLetter(ch));
        this.encodeDecode = (encoding, decoding, char) => {
            const charCode = char.charCodeAt(0);
            if (charCode > 90 || charCode < 65) {
                return char;
            }
            const idx = encoding.indexOf(char);
            const letter = decoding[idx];
            this.permute(idx);
            return letter;
        };
        this.join = (func) => this.text.split("").reduce((acc, ch) => (acc.concat(func(ch))), "");
        this.text = text;
        this.left = left;
        this.right = right;
        this.permuter = permuter;
    }
}
exports.default = Chaocipher;
