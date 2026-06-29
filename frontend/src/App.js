import React, { useState } from "react";
import axios from "axios";

function App() {
  const [pdf, setPdf] = useState(null);
  const [questions, setQuestions] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setPdf(e.target.files[0]);
  };

  const uploadPDF = async () => {
    if (!pdf) {
      alert("Please select a PDF");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", pdf);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(response.data.message);
    } catch (err) {
      console.error(err);
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  const generateQuestions = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/generate"
      );

      setQuestions(response.data.questions);
    } catch (err) {
      console.error(err);
      alert("Generation Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>PDF Bloom Chatbot</h1>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />

      <br />
      <br />

      <button onClick={uploadPDF}>
        Upload PDF
      </button>

      <br />
      <br />

      <button onClick={generateQuestions}>
        Generate Bloom Questions
      </button>

      <br />
      <br />

      {loading && <h3>Please wait...</h3>}

      <h2>Generated Questions</h2>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          background: "#f2f2f2",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        {questions}
      </pre>
    </div>
  );
}

export default App;