const CLOUDS = [
    { l: -22, t: -8, w: 70, dir: -1, speed: 1.0,  yc: 4,   v: 0.30, shade: "a", delay: 0 },
    { l: 32,  t: -10, w: 72, dir: 1, speed: 1.25, yc: 10,  v: 0.28, shade: "b", delay: -2 },

    { l: -32, t: 7,  w: 76, dir: -1, speed: 1.3,  yc: 20,  v: 0.36, shade: "c", delay: -4 },
    { l: 26,  t: 8,  w: 70, dir: 1,  speed: 1.1,  yc: 26,  v: 0.38, shade: "a", delay: -1 },

    { l: -20, t: 23, w: 72, dir: -1, speed: 1.15, yc: 36,  v: 0.26, shade: "b", delay: -6 },
    { l: 34,  t: 24, w: 74, dir: 1,  speed: 1.4,  yc: 42,  v: 0.22, shade: "d", delay: -3 },

    { l: -30, t: 39, w: 76, dir: -1, speed: 1.05, yc: 52,  v: 0.34, shade: "a", delay: -5 },
    { l: 28,  t: 40, w: 72, dir: 1,  speed: 1.2,  yc: 58,  v: 0.34, shade: "c", delay: -7 },

    { l: -22, t: 55, w: 74, dir: -1, speed: 1.35, yc: 68,  v: 0.30, shade: "d", delay: -2 },
    { l: 32,  t: 56, w: 76, dir: 1,  speed: 1.0,  yc: 74,  v: 0.26, shade: "b", delay: -4 },

    { l: -30, t: 71, w: 72, dir: -1, speed: 1.25, yc: 84,  v: 0.36, shade: "a", delay: -6 },
    { l: 26,  t: 72, w: 74, dir: 1,  speed: 1.15, yc: 90,  v: 0.30, shade: "c", delay: -1 },

    { l: -22, t: 86, w: 76, dir: -1, speed: 1.1,  yc: 98,  v: 0.28, shade: "b", delay: -3 },
    { l: 30,  t: 87, w: 74, dir: 1,  speed: 1.45, yc: 100, v: 0.36, shade: "a", delay: -5 }
];

export default function Clouds({ parked = false }) {
    return (
        <div
            className={`clouds ${parked ? "clouds--parked" : ""}`}
            aria-hidden="true"
        >
            {CLOUDS.map((cloud, index) => (
                <div
                    key={index}
                    className={`cloud cloud--${cloud.shade}`}
                    style={{
                        "--l": cloud.l,
                        "--t": cloud.t,
                        "--w": cloud.w,
                        "--dir": cloud.dir,
                        "--speed": cloud.speed,
                        "--yc": cloud.yc,
                        "--v": cloud.v,
                        "--delay": `${cloud.delay}s`
                    }}
                >
                    <svg
                        className="cloud-shape"
                        viewBox="30 2 180 108"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        <rect x="30" y="70" width="180" height="40" rx="20" />
                        <circle cx="80" cy="70" r="38" />
                        <circle cx="125" cy="50" r="48" />
                        <circle cx="175" cy="75" r="32" />
                        <circle
                            className="cloud-highlight"
                            cx="122"
                            cy="44"
                            r="38"
                        />
                    </svg>
                </div>
            ))}
        </div>
    );
}
