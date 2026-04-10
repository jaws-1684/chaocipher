import { Arguments } from "./index";

export const isString = (text: unknown): text is string => {
  return typeof text === "string" || text instanceof String;
};
export const isOperation = (op: string): boolean => {
  return (
    isString(op) &&
    Object.values(Arguments)
      .map((v) => v.toString())
      .includes(op)
  );
};
