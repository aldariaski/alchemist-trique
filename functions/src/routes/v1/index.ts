import express from "express";

import authenticationRoute from "./authentication.route";
import locationRoute from "./location.route";
import usersRoute from "./user.route";
import queueRoute from "./antrian.route"
import notificationRoute from "./notification.route"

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
    path: "/users",
    route: usersRoute,
  },
  {
    path: "/queue",
    route: queueRoute,
  },
  {
    path: "/notification",
    route: notificationRoute,
  }
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
