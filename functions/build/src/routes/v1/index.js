"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const express_1 = (0, tslib_1.__importDefault)(require("express"));
<<<<<<< HEAD
const authentication_route_1 = (0, tslib_1.__importDefault)(require("./authentication.route"));const location_route_1 = (0, tslib_1.__importDefault)(require("./location.route"));
=======
const authentication_route_1 = (0, tslib_1.__importDefault)(require("./authentication.route"));
<<<<<<< HEAD
=======
const location_route_1 = (0, tslib_1.__importDefault)(require("./location.route"));
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
const router = express_1.default.Router();
const defaultRoutes = [
    {
        path: "/authentication",
        route: authentication_route_1.default,
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
    },
    {
        path: "/location",
        route: location_route_1.default,
<<<<<<< HEAD
=======
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
    }
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map