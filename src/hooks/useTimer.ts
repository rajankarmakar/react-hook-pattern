import { useEffect, useRef, useState } from "react";

const useTimer = (initialSecconds = 0, isCountDown = false) => {
    const [seconds, setSeconds] = useState(initialSecconds);
    const [isActive, setIsActive] = useState(false);
    const counterRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (isActive) {
            counterRef.current = setInterval(() => {
                setSeconds((prevSeconds) => {
                    if (isCountDown && prevSeconds <= 0) {
                        if (counterRef.current) {
                            clearInterval(counterRef.current);
                        }
                        return 0;
                    }
                    return isCountDown ? prevSeconds - 1 : prevSeconds + 1;
                });
            }, 1000);
        } else if (!isActive && counterRef.current) {
            clearInterval(counterRef.current);
        }

        return () => {
            if (counterRef.current !== null) {
                clearInterval(counterRef.current);
                counterRef.current = null;
            }
        };
    }, [isActive, isCountDown]);

    const start = () => setIsActive(true);
    const stop = () => setIsActive(false);
    const reset = () => {
        setIsActive(false);
        setSeconds(initialSecconds);
    };

    return { seconds, isActive, start, stop, reset };
};

export default useTimer;
