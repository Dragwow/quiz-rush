const CONFETTI = Array.from({ length: 30 }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    delay: (i % 8) * 0.18,
    duration: 3.4 + (i % 5) * 0.45,
    drift: (i % 2 ? 1 : -1) * (24 + ((i * 13) % 70)),
    tone: i % 4
}));

export default function ResultsScreen({
    gameManager,
    onReview,
    onPlayAgain,
    onNewGame
}) {
    const ranking = gameManager.getRankedLeaderBoard();
    const winners = gameManager.getWinners();

    return (
        <main className="app">
            <div className="confetti" aria-hidden="true">
                {CONFETTI.map((piece, index) => (
                    <span
                        key={index}
                        className={`confetti-piece tone-${piece.tone}`}
                        style={{
                            left: `${piece.left}%`,
                            animationDelay: `${piece.delay}s`,
                            animationDuration: `${piece.duration}s`,
                            "--drift": `${piece.drift}px`
                        }}
                    />
                ))}
            </div>

            <section className="results-screen">
                <h1>Results</h1>

                <p className="winner-text">
                    {winners.length === 1
                        ? `Winner: ${winners[0].name}`
                        : `Draw: ${winners.map(w => w.name).join(", ")}`}
                </p>

                <ol className="leaderboard">
                    {ranking.map(({ player, rank }) => (
                        <li
                            key={player.id}
                            className="leaderboard-row"
                            data-rank={rank}
                            style={{ borderColor: player.color }}
                        >
                            <span className="rank">{rank}</span>
                            <span
                                className="player-name"
                                style={{ color: player.color }}
                            >
                                {player.name}
                            </span>
                            <span className="player-correct">
                                {player.getCorrectCount()} /{" "}
                                {gameManager.questionsPerPlayer} correct
                            </span>
                            <span className="player-score">
                                {player.score} pts
                            </span>
                        </li>
                    ))}
                </ol>

                <div className="results-actions">
                    <button type="button" onClick={onReview}>
                        Review Answers
                    </button>
                    <button type="button" onClick={onPlayAgain}>
                        Play Again
                    </button>
                    <button type="button" onClick={onNewGame}>
                        Start New Game
                    </button>
                </div>
            </section>
        </main>
    );
}
