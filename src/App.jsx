import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [urlList, setUrlList] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("urls")) || [];
    setUrlList(stored);
  }, []);

  const generateShortCode = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch {
      return false;
    }
  };

  const handleShorten = () => {
    if (!originalUrl.trim() || !isValidUrl(originalUrl)) {
      alert("Please enter a valid URL");
      return;
    }

    const shortCode = generateShortCode();
    const newEntry = {
      id: shortCode,
      original: originalUrl,
      shortUrl: `https://short.ly/${shortCode}`,
    };

    const updated = [newEntry]; // keep only latest
    setUrlList(updated);
    localStorage.setItem("urls", JSON.stringify(updated));
    setOriginalUrl("");
  };

  const handleClear = () => {
    setUrlList([]);
    localStorage.removeItem("urls");
  };

  return (
    <div className="app-container">
      {/* Background blobs */}
      <div className="blob blob-blue"></div>
      <div className="blob blob-purple"></div>
      <div className="blob blob-pink"></div>

      {/* Card */}
      <div className="card">
        <h1>🔗 URL Shortener</h1>

        <div className="input-row">
          <input
            type="text"
            placeholder="Enter long URL..."
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
          />
          <button className="button" onClick={handleShorten}>Shorten</button>
        </div>

        {urlList.length > 0 && (
          <div className="url-box">
            {urlList.map((item) => (
              <div key={item.id}>
                <p>
                  <strong>Original:</strong>{" "}
                  <a href={item.original} target="_blank" rel="noopener noreferrer">
                    {item.original}
                  </a>
                </p>
                <p>
                  <strong>Short:</strong>{" "}
                  <a href={item.shortUrl} target="_blank" rel="noopener noreferrer">
                    {item.shortUrl}
                  </a>
                </p>
              </div>
            ))}
            <button className="clear-btn" onClick={handleClear}>Clear</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
