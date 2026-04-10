"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Arguments = void 0;
const chaocipher_1 = __importDefault(require("./chaocipher"));
const utils_1 = require("./utils");
var Arguments;
(function (Arguments) {
    Arguments["Decode"] = "decode";
    Arguments["Encode"] = "encode";
})(Arguments || (exports.Arguments = Arguments = {}));
const parseArguments = (args) => {
    if (args.length > 4)
        throw new Error("Too many arguments");
    if (args.length < 4)
        throw new Error("Too few arguments");
    if ((0, utils_1.isOperation)(args[2]) && (0, utils_1.isString)(args[3])) {
        return {
            operation: args[2],
            text: args[3]
        };
    }
    else {
        throw new Error('Provided arguments are not valid!');
    }
    ;
};
const executeOperation = (operation, text) => {
    const chaocipher = new chaocipher_1.default({
        text: text
    });
    switch (operation) {
        case "encode":
            return chaocipher.encode();
            break;
        case "decode":
            return chaocipher.decode();
            break;
        default:
            throw new Error(operation + 'Operation is not valid!');
    }
};
const { operation, text } = parseArguments(process.argv);
const op = operation;
try {
    console.log(executeOperation(op, text));
}
catch (e) {
    let errorMessage = "Something went wrong: ";
    if (e instanceof Error) {
        errorMessage += e.message;
    }
    console.log(errorMessage);
}
