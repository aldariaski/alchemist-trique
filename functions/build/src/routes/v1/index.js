"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const express_1 = (0, tslib_1.__importDefault)(require("express"));

const authentication_route_1 = (0, tslib_1.__importDefault)(require("./authentication.route"));const location_route_1 = (0, tslib_1.__importDefault)(require("./location.route"));

const authentication_route_1 = (0, tslib_1.__importDefault)(require("./authentication.route"));

const location_route_1 = (0, tslib_1.__importDefault)(require("./location.route"));

const router = express_1.default.Router();
const defaultRoutes = [
    {
        path: "/authentication",
        route: authentication_route_1.default,

    },
    {
        path: "/location",
        route: location_route_1.default,

    }
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map