import { useEffect, useRef, useState } from "react";

export default function Timer({ duration = 15, onTimeUp, resetKey }) {
    const [timeLeft, setTimeLeft] = useState(duration);
    const onTimeUpRef = useRef(onTimeUp);

    useEffect(() => {
        onTimeUpRef.current = onTimeUp;
    }, [onTimeUp]);

    useEffect(() => {
        let remaining = duration;
        setTimeLeft(duration);

        const id = setInterval(() => {
            remaining -= 1;
            setTimeLeft(remaining);

            if (remaining <= 0) {
                clearInterval(id);
                onTimeUpRef.current();
            }
        }, 1000);

        return () => clearInterval(id);
    }, [duration, resetKey]);

    return (
        <div
            className={`timer ${timeLeft <= 5 ? "timer--warning" : ""}`}
            style={{ "--progress": Math.max(0, timeLeft / duration) }}
        >
            <span>{timeLeft}</span>
            <span>SECONDS</span>
        </div>
    );
}
