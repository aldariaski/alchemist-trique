import express from "express";

import authenticationRoute from "./authentication.route";
import locationRoute from "./location.route";
import penggunaAntrianRoute from "./penggunaAntrian.route"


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
  }
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
