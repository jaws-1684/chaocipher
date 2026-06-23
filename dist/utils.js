"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isOperation = exports.isString = void 0;
const index_1 = require("./index");
const isString = (text) => {
    return typeof text === "string" || text instanceof String;
};
exports.isString = isString;
const isOperation = (op) => {
    return ((0, exports.isString)(op) &&
        Object.values(index_1.Arguments)
            .map((v) => v.toString())
            .includes(op));
};
exports.isOperation = isOperation;
