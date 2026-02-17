import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + file.originalname;
    cb(null, unique);
  },
});

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith("image/")) {
    return cb(new Error("Only image files are allowed"), false);
  }

  cb(null, true); // ✅ MUHIM
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

app.post("/uploads", upload.single("avatar"), (req, res) => {
  res.json({
    message: "File uploaded successfully",
    file: req.file,
    originalName: req.file.originalname,
    size: req.file.size,
    filePath: "/uploads/" + req.file.filename,
  });
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(7676, () => {
  console.log("Server started on port 7676, http://localhost:7676");
});
