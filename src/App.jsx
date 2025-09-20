import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleShorten = async () => {
    if (!url) {
      setError("Please enter a URL");
      return;
    }

    setLoading(true);
    setError("");
    setShortUrl("");

    try {
      const response = await axios.get(
        `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`
      );
      setShortUrl(response.data);
    } catch {
      setError("Failed to shorten URL. Try again!");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (shortUrl) navigator.clipboard.writeText(shortUrl);
  };

  return (
    <div className="container">
      <h1>React URL Shortener</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter your URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button onClick={handleShorten}>
          {loading ? "Shortening..." : "Shorten"}
        </button>
      </div>

      {shortUrl && (
        <div className="short-url-card">
          <p>Short URL:</p>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer">
            {shortUrl}
          </a>
          <button className="copy-btn" onClick={handleCopy}>
            Copy
          </button>
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;
