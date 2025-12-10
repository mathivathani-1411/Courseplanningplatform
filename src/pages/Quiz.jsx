import "./pages.css";
import { useParams } from "react-router-dom";
import { useState } from "react";

const quizData = {
  1: [
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Markup Language",
        "HighText Machine Language"
      ],
      answer: 0
    },
    {
      question: "Which CSS property controls text size?",
      options: ["font-style", "text-size", "font-size", "text-font"],
      answer: 2
    },
    {
      question: "Which tag creates a hyperlink?",
      options: ["<link>", "<href>", "<a>", "<url>"],
      answer: 2
    },
    {
      question: "Which is the largest HTML heading?",
      options: ["<h6>", "<h1>", "<heading>", "<title>"],
      answer: 1
    },
    {
      question: "Which language styles web pages?",
      options: ["HTML", "CSS", "Python", "SQL"],
      answer: 1
    }
  ],
  2: [
    {
      question: "Who created Python?",
      options: ["Bill Gates", "Guido van Rossum", "James Gosling", "Dennis Ritchie"],
      answer: 1
    },
    {
      question: "Which keyword defines a function?",
      options: ["func", "def", "define", "function"],
      answer: 1
    },
    {
      question: "Which extension is correct for Python file?",
      options: [".py", ".python", ".pt", ".p"],
      answer: 0
    },
    {
      question: "Which data type is immutable?",
      options: ["List", "Dictionary", "Tuple", "Set"],
      answer: 2
    }
  ]
  // you can add more courses here if you like
};

const courseNames = {
  1: "Web Development Bootcamp",
  2: "Python Programming"
};

export default function Quiz() {
  const { id } = useParams();
  const questions = quizData[id] || [];

  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(null);
  const [passed, setPassed] = useState(false);

  const submitQuiz = () => {
    let total = 0;
    questions.forEach((q, index) => {
      if (selected[index] === q.answer) total++;
    });

    setScore(total);

    if (total === questions.length && questions.length > 0) {
      setPassed(true);
      localStorage.setItem("completedCourse", courseNames[id] || "");
    } else {
      setPassed(false);
    }
  };

  return (
    <div className="page">
      <h1>Quiz for Course {id}</h1>

      {questions.length === 0 ? (
        <p>No quiz available for this course yet.</p>
      ) : (
        <div className="quiz-container">
          {questions.map((q, index) => (
            <div key={index} className="quiz-card">
              <h3>
                {index + 1}. {q.question}
              </h3>

              {q.options.map((option, i) => (
                <label key={i} className="quiz-option">
                  <input
                    type="radio"
                    name={`q${index}`}
                    value={i}
                    onChange={() =>
                      setSelected((prev) => ({ ...prev, [index]: i }))
                    }
                  />
                  {option}
                </label>
              ))}
            </div>
          ))}

          <button className="btn" onClick={submitQuiz}>
            Submit Quiz
          </button>

          {score !== null && (
            <div className="score-box">
              <h2>
                Your Score: {score} / {questions.length}
              </h2>
              {passed ? (
                <>
                  <p style={{ color: "green", fontWeight: "bold" }}>
                    🎉 Perfect Score! Certificate Unlocked!
                  </p>
                  <a
                    className="btn"
                    href={`/certificate/${id}`}
                    style={{ marginTop: 10, display: "inline-block" }}
                  >
                    View Certificate
                  </a>
                </>
              ) : (
                <>
                  <p style={{ color: "red", fontWeight: "bold" }}>
                    ❌ You must answer ALL questions correctly.
                  </p>
                  <p>Try again!</p>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
