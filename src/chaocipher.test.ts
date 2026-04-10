import Chaocipher from "./chaocipher";
import Permuter from "./permuter";

describe("Chaocipher", () => {
  it("#encodeLetter returns the corresponding char", () => {
    const cipher = new Chaocipher({ permuter: Permuter });
    expect(cipher.encodeLetter("A")).toBe("P");
  });
  it("#decodeLetter returns the corresponding char", () => {
    const cipher = new Chaocipher({ permuter: Permuter });
    expect(cipher.decodeLetter("P")).toBe("A");
  });
  it("#encode returns an empty string if no arguments are provided", () => {
    const cipher = new Chaocipher({ permuter: Permuter });
    expect(cipher.encode()).toBe("");
  });
  it("#encode returns the correct encoded string", () => {
    const plainText = "WELLDONEISBETTERTHANWELLSAID";
    const cipher = new Chaocipher({ text: plainText, permuter: Permuter });
    expect(cipher.encode()).toEqual("OAHQHCNYNXTSZJRRHJBYHQKSOUJY");
  });
  it("#encode returns the correct decoded string", () => {
    const plainText = "OAHQHCNYNXTSZJRRHJBYHQKSOUJY";
    const cipher = new Chaocipher({ text: plainText, permuter: Permuter });
    expect(cipher.decode()).toEqual("WELLDONEISBETTERTHANWELLSAID");
  });
});
