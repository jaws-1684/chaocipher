"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chaocipher_1 = __importDefault(require("./chaocipher"));
const permuter_1 = __importDefault(require("./permuter"));
describe("Chaocipher", () => {
    it("#encodeLetter returns the corresponding char", () => {
        const cipher = new chaocipher_1.default({ permuter: permuter_1.default });
        expect(cipher.encodeLetter("A")).toBe("P");
    });
    it("#decodeLetter returns the corresponding char", () => {
        const cipher = new chaocipher_1.default({ permuter: permuter_1.default });
        expect(cipher.decodeLetter("P")).toBe("A");
    });
    it("#encode returns an empty string if no arguments are provided", () => {
        const cipher = new chaocipher_1.default({ permuter: permuter_1.default });
        expect(cipher.encode()).toBe("");
    });
    it("#encode returns the correct encoded string", () => {
        const plainText = "WELLDONEISBETTERTHANWELLSAID";
        const cipher = new chaocipher_1.default({ text: plainText, permuter: permuter_1.default });
        expect(cipher.encode()).toEqual("OAHQHCNYNXTSZJRRHJBYHQKSOUJY");
    });
    it("#encode returns the correct decoded string", () => {
        const plainText = "OAHQHCNYNXTSZJRRHJBYHQKSOUJY";
        const cipher = new chaocipher_1.default({ text: plainText, permuter: permuter_1.default });
        expect(cipher.decode()).toEqual("WELLDONEISBETTERTHANWELLSAID");
    });
});
