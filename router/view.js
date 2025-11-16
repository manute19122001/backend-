import { Router } from "express";
import { productos } from "../src/productos/product";

const router = Router();

router.get("/", (req, res) => {
res.render("home",{productos});
});

export default router;