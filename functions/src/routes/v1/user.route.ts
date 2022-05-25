import { UserController } from "../../controllers";
import express from "express";
import { appAuth } from "../../middlewares/auth";

const router = express.Router();

router.get("/detail/:pathId",
    UserController.getDetailUser,
);

router.get("/detail/:pathId/pa",
    UserController.getDetailPAUser,
);

router.put("",
    appAuth,
    UserController.updateProfile,
);

router.get("",
    appAuth,
    UserController.searchUser,
);


router.get("/pa",
    appAuth,
    UserController.searchpaUser,
);

router.put("/:pathId/block",
    appAuth,
    UserController.blockUser,
);

router.put("/:pathId/unblock",
    appAuth,
    UserController.unblockUser,
);


export default router;
