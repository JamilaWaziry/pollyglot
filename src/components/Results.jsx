function Results({ originalText, translation, onReset }) {
  return (
    <div className="content">
      <h2>Original text 👇</h2>

      <div className="result-box">{originalText}</div>

      <h2>Your translation 👇</h2>

      <div className="result-box">{translation}</div>

      <button onClick={onReset}>Start Over</button>
    </div>
  );
}

export default Results;
