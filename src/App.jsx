import { useEffect, useState } from "react";

import Clouds from "./components/Clouds.jsx";
import MenuScreen from "./screens/MenuScreen.jsx";
import PlayerSelection from "./screens/PlayerSelection.jsx";
import StartGameScreen from "./screens/StartGameScreen.jsx";
import GameScreenStart from "./screens/GameScreenStart.jsx";
import GameScreen from "./screens/GameScreen.jsx";
import ResultsScreen from "./screens/ResultsScreen.jsx";
import ReviewScreen from "./screens/ReviewScreen.jsx";

import GameManager from "./game/GameManager.jsx";
import quizData from "./data/Questions.jsx";
import { MAX_PLAYERS, TURN_ORDER } from "./config/config.js";

import "./App.css";

const DEFAULT_PLAYER_SETUP = {
    count: 1,
    names: Array(MAX_PLAYERS).fill("")
};

const DEFAULT_SETTINGS = {
    category: "Mixed",
    questionsPerPlayer: 3
};

function App() {
    const [screen, setScreen] = useState("home");
    const [playerSetup, setPlayerSetup] = useState(DEFAULT_PLAYER_SETUP);
    const [players, setPlayers] = useState([]);
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);
    const [gameManager, setGameManager] = useState(null);
    const [, setVersion] = useState(0); // принудительная перерисовка

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [screen]);

    const startGame = chosenSettings => {
        setSettings(chosenSettings);
        setGameManager(
            new GameManager(
                { ...chosenSettings, turnOrder: TURN_ORDER },
                players,
                quizData.questions
            )
        );
        setScreen("roundStart");
    };

    const handleAnswer = selectedAnswer => {
        gameManager.submitAnswer(selectedAnswer);

        if (gameManager.gameFinished) {
            setScreen("results");
        } else if (gameManager.isNewPlayerTurn()) {
            setScreen("roundStart");
        } else {
            setVersion(version => version + 1);
        }
    };

    const playAgain = () => {
        gameManager.reset();
        setScreen("roundStart");
    };

    const newGame = () => {
        setGameManager(null);
        setScreen("players");
    };

    return (
        <>
            {}
            {screen !== "home" && <Clouds parked />}

            {screen === "home" && (
                <MenuScreen onStart={() => setScreen("players")} />
            )}

            {screen === "players" && (
                <PlayerSelection
                    initialSetup={playerSetup}
                    onBack={() => setScreen("home")}
                    onNext={({ players: selectedPlayers, ...setup }) => {
                        setPlayerSetup(setup);
                        setPlayers(selectedPlayers);
                        setScreen("settings");
                    }}
                />
            )}

            {screen === "settings" && (
                <StartGameScreen
                    initialSettings={settings}
                    onBack={currentSettings => {
                        setSettings(currentSettings);
                        setScreen("players");
                    }}
                    onStart={startGame}
                />
            )}

            {screen === "roundStart" && gameManager && (
                <GameScreenStart
                    gameManager={gameManager}
                    onStart={() => setScreen("game")}
                />
            )}

            {screen === "game" && gameManager && (
                <GameScreen
                    key={gameManager.currentTurnIndex}
                    gameManager={gameManager}
                    onAnswer={handleAnswer}
                />
            )}

            {screen === "results" && gameManager && (
                <ResultsScreen
                    gameManager={gameManager}
                    onReview={() => setScreen("review")}
                    onPlayAgain={playAgain}
                    onNewGame={newGame}
                />
            )}

            {screen === "review" && gameManager && (
                <ReviewScreen
                    gameManager={gameManager}
                    onBack={() => setScreen("results")}
                />
            )}
        </>
    );
}

export default App;
