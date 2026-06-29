const path = require("path");
const { spawn } = require("child_process");
const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());
app.use(express.json());

// Python executable
const pythonPath = path.join(
  __dirname,
  "../.venv/Scripts/python.exe"
);

// Store uploaded PDFs
const upload = multer({
  dest: "uploads/",
});

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Upload PDF
app.post("/upload", upload.single("pdf"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      message: "No PDF uploaded",
    });
  }

  const pdfPath = req.file.path;

  console.log("Uploaded:", pdfPath);

 const python = spawn(pythonPath, [
  path.join(__dirname, "../python-ai/embed_pdf.py"),
  pdfPath,
]);

  python.stdout.on("data", (data) => {
    console.log(data.toString());
  });

  python.stderr.on("data", (data) => {
    console.error(data.toString());
  });

  python.on("close", () => {
    res.json({
      message: "PDF uploaded and processed successfully!",
    });
  });
});

// Generate Bloom Questions
app.post("/generate", (req, res) => {
  const python = spawn(pythonPath, [
  path.join(__dirname, "../python-ai/chat.py"),
]);

  let output = "";

  python.stdout.on("data", (data) => {
    output += data.toString();
  });

  python.stderr.on("data", (data) => {
    console.error(data.toString());
  });

  python.on("close", () => {
    res.json({
      questions: output,
    });
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});