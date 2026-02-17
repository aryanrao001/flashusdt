import express from "express";
import { getMintHistory, mint } from "../controllers/tokenController.js";
import { transfer } from "../controllers/tokenTransferController.js";

const tokenRouter = express.Router();

tokenRouter.post("/mint", mint);
tokenRouter.get("/history",getMintHistory);
tokenRouter.post("/transfer", transfer);


export default tokenRouter;
