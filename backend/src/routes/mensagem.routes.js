import express from "express";
import { perguntar } from "../controllers/mensagem.controller.js";

const router = express.Router();

router.post("/perguntar", perguntar);

export default router;
