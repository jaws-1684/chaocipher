import Permuter from "./permuter";
type CallbackFunctionVariadic = (...args: string[]) => string;

export default class Chaocipher {
  text: string;
  left: string;
  right: string;
  permuter: typeof Permuter;

  constructor({
    text = "",
    left = "HXUCZVAMDSLKPEFJRIGTWOBNYQ",
    right = "PTLNBQDEOYSFAVZKGJRIHWXUMC",
    permuter = Permuter,
  }) {
    this.text = text;
    this.left = left;
    this.right = right;
    this.permuter = permuter;
  }
  permute = (idx: number) => {
    const { right, left } = new this.permuter({
      index: idx,
      left: this.left,
      right: this.right,
    }).permute();
    this.left = left;
    this.right = right;
  };
  encodeLetter = (char: string) =>
    this.encodeDecode(this.right, this.left, char);
  decodeLetter = (char: string) =>
    this.encodeDecode(this.left, this.right, char);
  decode = () => this.join((ch: string) => this.decodeLetter(ch));
  encode = () => this.join((ch: string) => this.encodeLetter(ch));

  private encodeDecode = (encoding: string, decoding: string, char: string) => {
    const charCode = char.charCodeAt(0);
    if (charCode > 90 || charCode < 65) {
      return char;
    }
    const idx = encoding.indexOf(char);
    const letter = decoding[idx];
    this.permute(idx);
    return letter;
  };
  private join = (func: CallbackFunctionVariadic) =>
    this.text.split("").reduce((acc: string, ch: string): string => (acc.concat(func(ch))), "");
}
