import React, { useState } from "react";

function App() {
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFile(e.target.files); // FileList
  };

  const uploadFile = async () => {
    if (!file) return alert("Please select a file");

    const formData = new FormData();

    // Append all selected files at once
    Array.from(file).forEach(f => formData.append("file", f));

    await fetch("http://localhost:9000/file-upload", {
      method: "POST",
      body: formData,
    });

    alert("Upload Successful");
  };

  return (
    <div>
      <h3>File Upload</h3>
      <input type="file" multiple onChange={handleChange} />
      <br /><br />
      <button onClick={uploadFile}>Upload</button>
    </div>
  );
}

export default App;
