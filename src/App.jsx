import { useState } from "react";
import Header from "./components/Header";
import TranslatorForm from "./components/TranslatorForm";
import Results from "./components/Results";
import "./App.css";

function App() {
  const [originalText, setOriginalText] = useState("");
  const [translation, setTranslation] = useState("");
  const [showResults, setShowResults] = useState(false);

  const handleTranslation = (original, translated) => {
    setOriginalText(original);
    setTranslation(translated);
    setShowResults(true);
  };

  const handleReset = () => {
    setOriginalText("");
    setTranslation("");
    setShowResults(false);
  };

  return (
    <div className="app">
      <div className="card">
        <Header />

        {!showResults ? (
          <TranslatorForm onTranslate={handleTranslation} />
        ) : (
          <Results
            originalText={originalText}
            translation={translation}
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  );
}

export default App;
