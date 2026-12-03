export default function ScoreBoard({ players, currentPlayerId }) {
    return (
        <div className="scoreboard">
            {players.map(player => (
                <div
                    key={player.id}
                    className={`score-card ${
                        player.id === currentPlayerId ? "active" : ""
                    }`}
                    style={{ borderColor: player.color }}
                >
                    <div className="player-name" style={{ color: player.color }}>
                        {player.name}
                    </div>
                    <div className="player-score">{player.score} pts</div>
                </div>
            ))}
        </div>
    );
}
