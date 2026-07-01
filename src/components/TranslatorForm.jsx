import { useState } from "react";
import franceFlag from "../assets/france.png";
import spainFlag from "../assets/spain.png";
import japanFlag from "../assets/japan.png";

function TranslatorForm({ onTranslate }) {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("French");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        "https://pollyglot-worker.codewekend-pollyglot.workers.dev",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text,
            language,
          }),
        },
      );

      const data = await response.json();

      onTranslate(text, data.translation);
    } catch (error) {
      setError("Translation failed. Please try again.");
      console.log(error);
    }

    setLoading(false);
  }

  return (
    <form className="content" onSubmit={handleSubmit}>
      <h2>Text to translate 👇</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="How are you?"
      />

      <h3>Select language 👇</h3>

      <label className="language-option">
        <input
          type="radio"
          value="French"
          checked={language === "French"}
          onChange={(e) => setLanguage(e.target.value)}
        />
        <span>French</span>
        <img src={franceFlag} alt="French flag" />
      </label>

      <label className="language-option">
        <input
          type="radio"
          value="Spanish"
          checked={language === "Spanish"}
          onChange={(e) => setLanguage(e.target.value)}
        />
        <span>Spanish</span>
        <img src={spainFlag} alt="Spanish flag" />
      </label>

      <label className="language-option">
        <input
          type="radio"
          value="Japanese"
          checked={language === "Japanese"}
          onChange={(e) => setLanguage(e.target.value)}
        />
        <span>Japanese</span>
        <img src={japanFlag} alt="Japanese flag" />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Translating..." : "Translate"}
      </button>
    </form>
  );
}

export default TranslatorForm;
