"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUnixTimestamp = void 0;
/**
 * @returns current time in Unix epoch timestamp format (seconds)
 */
function getCurrentUnixTimestamp() {
    return Math.ceil(new Date().getTime() / 1000);
}
exports.getCurrentUnixTimestamp = getCurrentUnixTimestamp;
//# sourceMappingURL=datetime.js.map