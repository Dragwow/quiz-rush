export default function GameScreenStart({ gameManager, onStart }) {
    const player = gameManager.getCurrentPlayer();

    if (!player) {
        return null;
    }

    const progress = gameManager.getQuestionProgress();

    return (
        <main className="app">
            <section className="round-start-screen">
                <p className="step-label">
                    PLAYER {player.id} / {gameManager.players.length}
                </p>

                <div
                    className="player-avatar"
                    style={{ backgroundColor: player.color }}
                    aria-hidden="true"
                >
                    {player.name.charAt(0).toUpperCase()}
                </div>

                <h1 style={{ color: player.color }}>{player.name}</h1>

                <p className="round-info">Score: {player.score} pts</p>
                <p className="round-info">
                    Question {progress.current} of {progress.total}
                </p>

                <button
                    type="button"
                    className="start_game-button"
                    onClick={onStart}
                >
                    Start
                </button>
            </section>
        </main>
    );
}
