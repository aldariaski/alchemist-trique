"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const express_1 = (0, tslib_1.__importDefault)(require("express"));
<<<<<<< HEAD
<<<<<<< HEAD
const authentication_route_1 = (0, tslib_1.__importDefault)(require("./authentication.route"));const location_route_1 = (0, tslib_1.__importDefault)(require("./location.route"));
=======
=======
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
const authentication_route_1 = (0, tslib_1.__importDefault)(require("./authentication.route"));
<<<<<<< HEAD
=======
const location_route_1 = (0, tslib_1.__importDefault)(require("./location.route"));
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
<<<<<<< HEAD
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
=======
=======
const authentication_route_1 = (0, tslib_1.__importDefault)(require("./authentication.route"));const location_route_1 = (0, tslib_1.__importDefault)(require("./location.route"));
>>>>>>> ef3c317b3026d7a75da57342fcca12270440ece5
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
const router = express_1.default.Router();
const defaultRoutes = [
    {
        path: "/authentication",
        route: authentication_route_1.default,
<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
=======
>>>>>>> ef3c317b3026d7a75da57342fcca12270440ece5
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
    },
    {
        path: "/location",
        route: location_route_1.default,
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
>>>>>>> feature/PBI-10_registrasi_pembuka_antrian_api
=======
>>>>>>> 3b703902ad58baefe357ba76da943e3e6cd1e8a5
=======
>>>>>>> ef3c317b3026d7a75da57342fcca12270440ece5
>>>>>>> 1c1d1d4f291b6865754c79fbd3ddb717bed6d147
    }
];
defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map