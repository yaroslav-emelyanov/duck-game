import { useEffect, useRef, useState, useCallback } from "react";
import { DateTime } from "luxon";

export const useTime = (
  endTime: DateTime | Date | string | number,
  onComplete?: () => void
): number => {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const requestRef = useRef<number>(0);
  const previousTimeRef = useRef<number>(0);
  const intervalRef = useRef<number>(1000 / 60); // ~60 FPS

  const animate = useCallback(
    (currentTime: number) => {
      if (!previousTimeRef.current) {
        previousTimeRef.current = currentTime;
      }

      const deltaTime = currentTime - previousTimeRef.current;

      // Обновляем не чаще, чем раз в interval
      if (deltaTime > intervalRef.current) {
        // Преобразуем endTime в DateTime
        const endDateTime = DateTime.fromJSDate(
          endTime instanceof DateTime ? endTime.toJSDate() : new Date(endTime)
        );

        const now = DateTime.now();
        const diff = endDateTime.diff(now, "milliseconds");
        const newTimeLeft = Math.max(0, diff.milliseconds);

        setTimeLeft(newTimeLeft);

        if (newTimeLeft <= 0) {
          if (requestRef.current) {
            cancelAnimationFrame(requestRef.current);
          }
          onComplete?.();
          return;
        }

        previousTimeRef.current = currentTime;
      }

      requestRef.current = requestAnimationFrame(animate);
    },
    [endTime]
  );

  useEffect(() => {
    // Преобразуем endTime в DateTime
    const endDateTime = DateTime.fromJSDate(
      endTime instanceof DateTime ? endTime.toJSDate() : new Date(endTime)
    );

    const now = DateTime.now();
    const diff = endDateTime.diff(now, "milliseconds");
    const initialTimeLeft = Math.max(0, diff.milliseconds);

    setTimeLeft(initialTimeLeft);

    if (initialTimeLeft > 0) {
      previousTimeRef.current = 0;
      requestRef.current = requestAnimationFrame(animate);
    } else {
      onComplete?.();
    }

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [endTime, animate]);

  return timeLeft;
};
