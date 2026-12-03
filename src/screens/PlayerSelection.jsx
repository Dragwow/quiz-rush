import { useState } from "react";
import { MAX_PLAYERS, PLAYER_COLORS } from "../config/config.js";

const playerOptions = [
    { count: 1, label: "Solo" },
    { count: 2, label: "Duel" },
    { count: 3, label: "Trio" },
    { count: 4, label: "Squad" }
];

const getPlayerName = (names, index) =>
    names[index].trim() || `Player ${index + 1}`;

export default function PlayerSelection({ initialSetup, onBack, onNext }) {
    const [playerCount, setPlayerCount] = useState(initialSetup.count);
    const [names, setNames] = useState(initialSetup.names);
    const [error, setError] = useState("");

    const changeName = (index, value) => {
        setNames(previous =>
            previous.map((name, i) => (i === index ? value : name))
        );
        setError("");
    };

    const handleNext = () => {
        const finalNames = Array.from({ length: playerCount }, (_, index) =>
            getPlayerName(names, index)
        );

        const lowerCased = finalNames.map(name => name.toLowerCase());
        const hasDuplicates = new Set(lowerCased).size !== lowerCased.length;

        if (hasDuplicates) {
            setError("Players must have different names.");
            return;
        }

        onNext({
            count: playerCount,
            names,
            players: finalNames.map((name, index) => ({
                name,
                color: PLAYER_COLORS[index]
            }))
        });
    };

    return (
        <main className="app">
            <div className="player-selection-screen">
                <div className="selection-header">
                    <p className="step-label">SETUP / STEP 01</p>
                    <h1>Select Players</h1>
                    <p className="selection-description">
                        Choose how many players will compete in Quiz Rush.
                    </p>
                </div>

                <div className="player-options">
                    {playerOptions.map(option => (
                        <button
                            key={option.count}
                            type="button"
                            className={`player-option ${
                                playerCount === option.count ? "active" : ""
                            }`}
                            onClick={() => {
                                setPlayerCount(option.count);
                                setError("");
                            }}
                        >
                            <span className="player-option-number">
                                {option.count}
                            </span>
                            <span className="player-option-label">
                                {option.label}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="selected-players">
                    <h2>Players in game</h2>

                    <div className="player-preview-list">
                        {Array.from({ length: playerCount }, (_, index) => (
                            <div
                                key={index}
                                className="player-preview"
                                style={{ borderColor: PLAYER_COLORS[index] }}
                            >
                                <span
                                    className="player-color-dot"
                                    style={{
                                        backgroundColor: PLAYER_COLORS[index]
                                    }}
                                />
                                <input
                                    className="player-name-input"
                                    type="text"
                                    maxLength={15}
                                    value={names[index]}
                                    placeholder={`Player ${index + 1}`}
                                    aria-label={`Name of player ${index + 1}`}
                                    aria-invalid={error ? "true" : "false"}
                                    onChange={event =>
                                        changeName(index, event.target.value)
                                    }
                                    style={{ color: PLAYER_COLORS[index] }}
                                />
                            </div>
                        ))}
                    </div>

                    <p className="form-error" role="alert">
                        {error}
                    </p>
                </div>

                <div className="selection-navigation">
                    <button
                        type="button"
                        className="setup-button previous-button"
                        onClick={onBack}
                    >
                        Previous
                    </button>
                    <button
                        type="button"
                        className="setup-button next-button"
                        onClick={handleNext}
                    >
                        Next
                    </button>
                </div>
            </div>
        </main>
    );
}
