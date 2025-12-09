import express from "express";
import {
  createBoards, getBoards,
  createMediums, getMediums,
  createClasses, getClasses,
  createAcademicYears, getAcademicYears,
  createBooks, getBooks
} from "../controllers/masterController.js";

const router = express.Router();

// Boards
router.post("/boards", createBoards);
router.get("/boards", getBoards);

// Mediums
router.post("/mediums", createMediums);
router.get("/mediums", getMediums);

// Classes
router.post("/classes", createClasses);
router.get("/classes", getClasses);

// Academic Years
router.post("/years", createAcademicYears);
router.get("/years", getAcademicYears);

// Books
router.post("/books", createBooks);
router.get("/books", getBooks);

export default router;
