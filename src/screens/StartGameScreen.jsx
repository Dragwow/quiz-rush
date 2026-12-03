import { useState } from "react";
import { CATEGORIES, QUESTION_COUNT_OPTIONS } from "../config/config.js";

export default function StartGameScreen({ initialSettings, onBack, onStart }) {
    const [category, setCategory] = useState(initialSettings.category);
    const [questionsPerPlayer, setQuestionsPerPlayer] = useState(
        initialSettings.questionsPerPlayer
    );

    const currentSettings = { category, questionsPerPlayer };

    return (
        <main className="app">
            <section className="game-settings-screen">
                <p className="step-label">SETUP / STEP 02</p>
                <h1>Game Settings</h1>

                <h2>Category</h2>
                <div className="category-options">
                    {CATEGORIES.map(item => (
                        <button
                            key={item}
                            type="button"
                            className={`category-option ${
                                category === item ? "active" : ""
                            }`}
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <h2>Questions per player</h2>
                <div className="question-count-options">
                    {QUESTION_COUNT_OPTIONS.map(count => (
                        <button
                            key={count}
                            type="button"
                            className={`question-count-option ${
                                questionsPerPlayer === count ? "active" : ""
                            }`}
                            onClick={() => setQuestionsPerPlayer(count)}
                        >
                            {count}
                        </button>
                    ))}
                </div>

                <div className="selection-navigation">
                    <button
                        type="button"
                        className="setup-button previous-button"
                        onClick={() => onBack(currentSettings)}
                    >
                        Previous
                    </button>
                    <button
                        type="button"
                        className="setup-button next-button"
                        onClick={() => onStart(currentSettings)}
                    >
                        Start Game
                    </button>
                </div>
            </section>
        </main>
    );
}
