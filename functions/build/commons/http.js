"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Http = void 0;
exports.Http = {
    /**
     * A function to standarize a API response
     *
     * @param isSuccess   Boolean
     * @param message     string
     * @param data        any
     * @param stack       string
     * @example
     *
     *    res.json(Http.response(true, "", { name: '' }, ''))
     */
    response: (isSuccess, message, data = null, stack = "") => {
        const result = {
            meta: {
                status: isSuccess ? "success" : "failed",
                message: isSuccess && message === "" ? "ok" : message,
            },
            data,
        };
        if (stack !== "")
            result.stack = stack;
        return result;
    },
};
//# sourceMappingURL=http.js.map