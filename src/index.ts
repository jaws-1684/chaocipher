import Chaocipher from "./chaocipher";
import { isOperation, isString } from "./utils";

type Operation = "encode" | "decode";

interface ArgumentsInterface {
  operation: Operation;
  text: string;
}
export enum Arguments {
  Decode = "decode",
  Encode = "encode",
}

const parseArguments = (args: string[]): ArgumentsInterface => {
  if (args.length > 4) throw new Error("Too many arguments");
  if (args.length < 4) throw new Error("Too few arguments");

  if (isOperation(args[2]) && isString(args[3])) {
    return {
      operation: args[2] as Operation,
      text: args[3],
    };
  } else {
    throw new Error("Provided arguments are not valid!");
  }
};

const executeOperation = (operation: Operation, text: string) => {
  const chaocipher = new Chaocipher({
    text: text,
  });
  switch (operation) {
    case "encode":
      return chaocipher.encode();
      break;
    case "decode":
      return chaocipher.decode();
      break;
    default:
      throw new Error(operation + "Operation is not valid!");
  }
};

const { operation, text } = parseArguments(process.argv);
const op = operation;

try {
  console.log(executeOperation(op, text));
} catch (e: unknown) {
  let errorMessage = "Something went wrong: ";
  if (e instanceof Error) {
    errorMessage += e.message;
  }
  console.log(errorMessage);
}
