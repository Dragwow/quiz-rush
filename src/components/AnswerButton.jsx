export default function AnswerButton({
    answer,
    index,
    selected,
    playerColor,
    onClick
}) {
    return (
        <button
            type="button"
            className={`answer-button ${selected ? "selected" : ""}`}
            onClick={onClick}
            style={
                selected
                    ? {
                        borderColor: playerColor,
                        backgroundColor: `${playerColor}25`
                    }
                    : {}
            }
        >
            <span className="answer-letter">
                {String.fromCharCode(65 + index)}
            </span>
            <span>{answer}</span>
        </button>
    );
}
