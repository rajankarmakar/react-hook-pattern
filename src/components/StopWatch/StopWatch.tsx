import useTimer from "../../hooks/useTimer";
import styles from "./StopWatch.module.css";

const StopWatch = () => {
    const { seconds, isActive, start, stop, reset } = useTimer();
    return (
        <>
            <div className={`${styles.cardwrapper}`}>
                <div className={`${styles.card}`}>
                    <div className={`${styles.icon}`}>⏱</div>
                    <h2>Stopwatch</h2>
                    <p className={`${styles.subtitle}`}>
                        Track your time with precision
                    </p>

                    <div className={`${styles.time}`}>{seconds}</div>

                    <div className={`${styles.buttons}`}>
                        <button
                            className={`${styles.start}`}
                            onClick={start}
                            disabled={isActive}
                        >
                            ▶ Start
                        </button>
                        <button
                            className={`${styles.pause}`}
                            onClick={stop}
                            disabled={!isActive}
                        >
                            ⏸ Pause
                        </button>
                        <button className={`${styles.reset}`} onClick={reset}>
                            ↺ Reset
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default StopWatch;
