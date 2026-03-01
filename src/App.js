import { useState } from "react";
import reactQuestions from "./react-questions.json";
import angularQuestions from "./angular-questions.json";

export default function App() {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState([]);

  function handleShowFlashcards() {
    if (topic === "react") setQuestions(reactQuestions);
    if (topic === "angular") setQuestions(angularQuestions);
  }
  return (
    <div className="App">
      <h1 className="header">Flashcards 🧠</h1>
      {questions.length === 0 ? (
        <div className="deck-selection">
          <h2>Select a deck</h2>
          <div className="radio-group">
            <label className="radio-card">
              <input
                type="radio"
                name="deck"
                value="react"
                checked={topic === "react"}
                onChange={(e) => setTopic(e.target.value)}
              />{" "}
              React Flashcards
            </label>
            <label className="radio-card">
              <input
                type="radio"
                name="deck"
                value="angular"
                checked={topic === "angular"}
                onChange={(e) => setTopic(e.target.value)}
              />{" "}
              Angular Flashcards
            </label>
          </div>
          <br />
          <br />
          <button
            className="show-btn"
            onClick={handleShowFlashcards}
            disabled={!topic}
          >
            Show Flashcards
          </button>
        </div>
      ) : (
        <FlashCards questions={questions} />
      )}
    </div>
  );
}

function FlashCards({ questions }) {
  console.log(questions, "-----");
  const [selectedId, setSelectedId] = useState(null);
  const [visitedCard, setVisitedCard] = useState([]);

  function handleClick(id) {
    setSelectedId(id);

    setVisitedCard((previous) =>
      previous.includes(id) ? previous : [...previous, id],
    );
  }

  return (
    <div className="flashcards">
      {questions.map((card) => (
        <Card
          id={card.id}
          question={card.question}
          answer={card.answer}
          key={card.id}
          selectedId={selectedId}
          visited={visitedCard.includes(card.id)}
          onSelect={handleClick}
        />
      ))}
    </div>
  );
}

function Card({ id, question, answer, selectedId, onSelect, visited }) {
  const flipped = id === selectedId;
  return (
    <div
      className={`card ${flipped ? "flipped" : ""}`}
      onClick={() => onSelect(id)}
    >
      {visited && <span className="tick">✅</span>}
      <div className="card-inner">
        <div className="card-front">{question}</div>
        <div className="card-back">{answer}</div>
      </div>
    </div>
  );
}
