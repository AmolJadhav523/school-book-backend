import express from "express";
import {
  createBookSet,
  getBookSets,
  getBookSetById,
  updateBookSet,
  deleteBookSet
} from "../controllers/bookSetController.js";

const router = express.Router();

router.post("/create", createBookSet);
router.get("/", getBookSets);
router.get("/:id", getBookSetById);
router.put("/:id", updateBookSet);
router.delete("/:id", deleteBookSet);

export default router;
