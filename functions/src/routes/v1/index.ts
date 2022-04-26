import express from "express";

import authenticationRoute from "./authentication.route";
import locationRoute from "./location.route";
import penggunaAntrianRoute from "./penggunaAntrian.route"
import usersRoute from "./user.route";
import queueRoute from "./antrian.route"

const router = express.Router();

const defaultRoutes = [
  {
    path: "/authentication",
    route: authenticationRoute,
  },
  {
    path: "/location",
    route: locationRoute,
  },
  {
    path: "/penggunaantrian",
    route: penggunaAntrianRoute,
  },
  {
    path: "/users",
    route: usersRoute,
  },
  {
    path: "/queue",
    route: queueRoute,
  }
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
