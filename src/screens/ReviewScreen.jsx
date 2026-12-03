import { useState } from "react";

export default function ReviewScreen({ gameManager, onBack }) {
    const [filter, setFilter] = useState("all");

    const items = gameManager
        .getReviewItems()
        .filter(item => filter === "all" || item.player.id === filter);

    return (
        <main className="app">
            <section className="review-screen">
                <h1>Review answers</h1>

                <div className="review-tabs">
                    <button
                        type="button"
                        className={`review-tab ${filter === "all" ? "active" : ""}`}
                        onClick={() => setFilter("all")}
                    >
                        All players
                    </button>

                    {gameManager.players.map(player => (
                        <button
                            key={player.id}
                            type="button"
                            className={`review-tab ${
                                player.id === filter ? "active" : ""
                            }`}
                            style={{ borderColor: player.color }}
                            onClick={() => setFilter(player.id)}
                        >
                            {player.name} ({player.score} pts)
                        </button>
                    ))}
                </div>

                <ol className="review-list">
                    {items.map(({ turnNumber, player, answer }) => (
                        <li key={turnNumber} className="review-item">
                            <div className="review-meta">
                                <span className="review-number">
                                    Question {turnNumber}
                                </span>
                                <span
                                    className="review-owner"
                                    style={{
                                        color: player.color,
                                        borderColor: player.color
                                    }}
                                >
                                    {player.name}
                                </span>
                            </div>

                            <h3>{answer.question}</h3>

                            {answer.skipped && (
                                <p className="review-skipped">
                                    No answer (0 pts)
                                </p>
                            )}

                            <ul className="review-options">
                                {answer.options.map((option, index) => {
                                    const isCorrect = index === answer.correctAnswer;
                                    const isSelected = index === answer.selectedAnswer;

                                    const style = isSelected && !isCorrect
                                        ? {
                                            borderColor: player.color,
                                            backgroundColor: `${player.color}18`
                                        }
                                        : undefined;

                                    return (
                                        <li
                                            key={index}
                                            className={`review-option ${
                                                isCorrect ? "correct" : ""
                                            } ${isSelected ? "selected" : ""}`}
                                            style={style}
                                        >
                                            <span className="answer-letter">
                                                {String.fromCharCode(65 + index)}
                                            </span>
                                            <span className="review-option-text">
                                                {option}
                                            </span>

                                            {isCorrect && (
                                                <span className="review-mark">
                                                    ✓ correct
                                                </span>
                                            )}

                                            {isSelected && (
                                                <span
                                                    className="review-chip"
                                                    style={{
                                                        backgroundColor: player.color
                                                    }}
                                                >
                                                    {player.name}
                                                </span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </li>
                    ))}
                </ol>

                <button type="button" onClick={onBack}>
                    Back to results
                </button>
            </section>
        </main>
    );
}
