"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const permuter_1 = __importDefault(require("./permuter"));
const LEFT = "HXUCZVAMDSLKPEFJRIGTWOBNYQ";
const RIGHT = "PTLNBQDEOYSFAVZKGJRIHWXUMC";
describe("Permuter", () => {
    it("#permuteLeft permutes the left alpahbet on Letter A", () => {
        const permuted = "PFJRIGTWOBNYQEHXUCZVAMDSLK";
        const permuter = new permuter_1.default({
            index: 12,
            left: LEFT,
            right: RIGHT,
        });
        expect(permuter.permuteLeft()).toEqual(permuted);
    });
    it("#permuteRight permutes the right alpahbet", () => {
        const permuted = "VZGJRIHWXUMCPKTLNBQDEOYSFA";
        const permuter = new permuter_1.default({
            index: 12,
            left: LEFT,
            right: RIGHT,
        });
        expect(permuter.permuteRight()).toEqual(permuted);
    });
});
