import { Router } from "express"
import {getAPI, postAPI, getPolo, getPing, getPotaxie} from "../controllers/index.controllers.js"

const router = Router()

router.get("/", getAPI);
router.post("/", postAPI);
router.get("/marco", getPolo);
router.get("/ping", getPing);
router.get("/a/b/c", getPotaxie);

export default router