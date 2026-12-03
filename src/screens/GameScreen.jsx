import { useRef, useState } from "react";
import AnswerButton from "../components/AnswerButton.jsx";
import ScoreBoard from "../components/ScoreBoard.jsx";
import Timer from "../components/Timer.jsx";
import { TIME_PER_QUESTION } from "../config/config.js";

export default function GameScreen({ gameManager, onAnswer }) {
    const player = gameManager.getCurrentPlayer();
    const turn = gameManager.getCurrentTurn();

    const [selected, setSelected] = useState(null);
    const selectedRef = useRef(null);
    const submittedRef = useRef(false);

    if (!player || !turn) {
        return null;
    }

    const { question } = turn;
    const progress = gameManager.getQuestionProgress();

    const handleSelect = index => {
        if (submittedRef.current) return;

        selectedRef.current = index;
        setSelected(index);
    };

    const submit = () => {
        if (submittedRef.current) return;

        submittedRef.current = true;
        onAnswer(selectedRef.current);
    };

    return (
        <main className="app">
            <section className="game-screen">
                {}
                <h1 className="turn-banner">
                    It&rsquo;s{" "}
                    <span style={{ color: player.color }}>{player.name}</span>
                    &rsquo;s turn
                </h1>

                <ScoreBoard
                    players={gameManager.players}
                    currentPlayerId={player.id}
                />

                <div className="question-header">
                    <span className="question-progress">
                        Question {progress.current} / {progress.total}
                    </span>

                    <div className="progress-dots" aria-hidden="true">
                        {Array.from({ length: progress.total }, (_, index) => (
                            <span
                                key={index}
                                className={`progress-dot ${
                                    index < progress.current - 1 ? "done" : ""
                                } ${
                                    index === progress.current - 1 ? "current" : ""
                                }`}
                                style={{ "--dot-color": player.color }}
                            />
                        ))}
                    </div>

                    <Timer
                        duration={TIME_PER_QUESTION}
                        resetKey={gameManager.currentTurnIndex}
                        onTimeUp={submit}
                    />
                </div>

                <h2 className="question-text">{question.question}</h2>

                <div className="answers">
                    {question.answers.map((answer, index) => (
                        <AnswerButton
                            key={index}
                            answer={answer}
                            index={index}
                            selected={selected === index}
                            playerColor={player.color}
                            onClick={() => handleSelect(index)}
                        />
                    ))}
                </div>

                <button
                    type="button"
                    className="submit-button"
                    disabled={selected === null}
                    onClick={submit}
                >
                    Submit
                </button>
            </section>
        </main>
    );
}
