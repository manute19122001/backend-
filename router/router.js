import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  try {
    res.render("realtime");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error interno del servidor");
  }
});

export default router;