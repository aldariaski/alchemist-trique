import express from "express";

import authenticationRoute from "./authentication.route";
import locationRoute from "./location.route";

const router = express.Router();

const defaultRoutes = [
  {
    path: "/authentication",
    route: authenticationRoute,
  },
  {
    path: "/location",
    route: locationRoute,
  }
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
