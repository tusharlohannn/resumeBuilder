import { useEffect, useState } from "react";

function App() {
  const [selectedText, setSelectedText] = useState("");

  useEffect(() => {
    chrome.runtime.sendMessage(
      { type: "GET_SELECTED_TEXT" },
      (response) => {
        setSelectedText(response?.text || "No text selected");
      }
    );
  }, []);

  return (
    <div style={{ padding: "10px", width: "300px" }}>
      <h3>Selected Text</h3>
      <p style={{ whiteSpace: "pre-wrap" }}>
        {selectedText}
      </p>
    </div>
  );
}

export default App;
