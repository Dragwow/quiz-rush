import { useEffect, useRef, useState } from "react";
import Clouds from "../components/Clouds.jsx";

const REVEAL_THRESHOLD = 0.1;

const SMOOTHING_MS = 110;

const clamp01 = value => Math.min(1, Math.max(0, value));

function MenuScreen({ onStart }) {
    const [view, setView] = useState("home");
    const [revealed, setRevealed] = useState(false);
    const stageRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [view]);

    useEffect(() => {
        if (view !== "home") return;

        const readTarget = () => clamp01(window.scrollY / window.innerHeight);

        let target = readTarget();
        let current = target;
        let frameId = 0;
        let lastTime = 0;

        const apply = () => {
            stageRef.current?.style.setProperty("--p", current.toFixed(4));
            setRevealed(current > REVEAL_THRESHOLD);
        };

        const tick = time => {
            const delta = lastTime ? time - lastTime : 16;
            lastTime = time;

            current += (target - current) * (1 - Math.exp(-delta / SMOOTHING_MS));

            if (Math.abs(target - current) < 0.0005) {
                current = target;
                apply();
                frameId = 0;
                lastTime = 0;
                return;
            }

            apply();
            frameId = requestAnimationFrame(tick);
        };

        const onScroll = () => {
            target = readTarget();

            if (!frameId) {
                frameId = requestAnimationFrame(tick);
            }
        };

        apply();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            cancelAnimationFrame(frameId);
        };
    }, [view]);

    const handleLogoClick = event => {
        event.preventDefault();

        if (view === "home") {
            // Возвращаем облака на место
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            setView("home");
        }
    };

    const liftClouds = () => {
        window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    };

    const header = (
        <header className="header">
            <a className="logo" href="#" onClick={handleLogoClick}>
                <span className="logo-icon"></span>
                QUIZ <span className="logo-accent">RUSH</span>
            </a>
        </header>
    );

    const footer = (
        <footer className="footer">
            <p className="footer-text">
                &copy; 2026 Quiz Rush. All rights reserved.
            </p>
        </footer>
    );

    if (view === "manual") {
        return (
            <>
                <Clouds parked />

                <main className="app">
                    {header}

                    <section className="home-screen">
                        <p className="eyebrow">Game manual</p>

                        <h2>How to play</h2>

                        <p className="description">
                            Choose your players and category. Answer questions
                            before the timer runs out. Earn 10 points for each
                            correct answer and aim for the top of the
                            leaderboard.
                        </p>

                        <div className="home-actions">
                            <button
                                className="secondary-button"
                                onClick={() => setView("home")}
                            >
                                Back to home
                            </button>
                        </div>
                    </section>

                    {footer}
                </main>
            </>
        );
    }

    return (
        <div className="menu-scroll">
            <main
                ref={stageRef}
                className={`app menu-stage ${revealed ? "is-revealed" : ""}`}
            >
                <div className="menu-content">
                    {header}

                    <section className="home-screen">
                        <h1>
                            THINK.
                            <br />
                            ANSWER.
                            <br />
                            <span className="accent-text">WIN.</span>
                        </h1>

                        <p className="description">
                            Test your knowledge and compete with others!
                        </p>

                        <div className="home-actions">
                            <button
                                className="start_game-button"
                                onClick={onStart}
                            >
                                Start Game
                            </button>

                            <button
                                className="how_to_play-button"
                                onClick={() => setView("manual")}
                            >
                                How to Play
                            </button>
                        </div>

                        <div className="feature-list">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                            <span>Mixed</span>
                        </div>

                        {}
                        <div className="hero-card" aria-hidden="true">
                            <span className="hero-card-score">+10 pts</span>

                            <div className="hero-card-top">
                                <span className="hero-card-badge">
                                    Question 3 / 5
                                </span>
                                <span className="hero-card-timer">12</span>
                            </div>

                            <p className="hero-card-question">
                                Which property changes text color?
                            </p>

                            <div className="hero-card-answers">
                                <span><b>A</b> font-color</span>
                                <span className="is-picked"><b>B</b> color</span>
                                <span><b>C</b> text-style</span>
                                <span><b>D</b> background</span>
                            </div>
                        </div>
                    </section>

                    {footer}
                </div>

                <Clouds />

                <button
                    type="button"
                    className="cloud-hint"
                    onClick={liftClouds}
                >
                    Scroll to lift the clouds
                    <span className="cloud-hint-arrow" aria-hidden="true">
                        ↓
                    </span>
                </button>
            </main>
        </div>
    );
}

export default MenuScreen;
