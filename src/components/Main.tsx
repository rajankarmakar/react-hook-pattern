import { Link } from "react-router-dom";
import useTimer from "../hooks/useTimer";

function formatTime(totalSeconds: number) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [hours, minutes, seconds]
        .map((unit) => String(unit).padStart(2, "0"))
        .join(":");
}

function Main() {
    const { isActive, seconds, start, stop, reset } = useTimer();
    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <div className="badge">✨ Modern Time Management</div>

                    <h1>
                        Measure Every <span>Second</span> That Matters
                    </h1>

                    <p>
                        A beautiful and simple web application featuring a
                        precise stopwatch and countdown timer. Stay focused,
                        improve productivity, and keep track of every moment
                        with an elegant experience.
                    </p>

                    <div className="hero-buttons">
                        <Link className="primary" to="/stopwatch">
                            Open Stopwatch
                        </Link>
                        <Link className="secondary" to="/countdown">
                            Start Countdown
                        </Link>
                    </div>
                </div>

                <div className="hero-card">
                    <div className="card">
                        <div className="clock">⏱</div>

                        <h2>Stopwatch</h2>

                        <div className="time">{formatTime(seconds)}</div>

                        <div className="buttons">
                            <button
                                className="start"
                                onClick={start}
                                disabled={isActive}
                            >
                                Start
                            </button>
                            <button
                                className="pause"
                                onClick={stop}
                                disabled={!isActive}
                            >
                                Pause
                            </button>
                            <button className="reset" onClick={reset}>
                                Reset
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features">
                <h2 className="section-title">Everything You Need</h2>

                <div className="grid">
                    <div className="feature">
                        <h3>⏱ Stopwatch</h3>
                        <p>
                            Measure elapsed time accurately with a clean,
                            distraction-free interface.
                        </p>
                    </div>

                    <div className="feature">
                        <h3>⏳ Countdown</h3>
                        <p>
                            Set countdown timers for work sessions, study,
                            workouts, or daily routines.
                        </p>
                    </div>

                    <div className="feature">
                        <h3>⚡ Fast & Responsive</h3>
                        <p>
                            Designed with modern UI principles for desktop,
                            tablet, and mobile devices.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Main;
