import { useEffect, useState } from 'react';

export interface LiveTimeState {
  readonly timeText: string;
  readonly dateLine: string;
  readonly dayOfMonth: number;
  readonly isNight: boolean;
  readonly dayKey: string;
}

function computeTimeState(now: Date): LiveTimeState {
  const hours24 = now.getHours();
  const isNight = hours24 >= 18 || hours24 < 6;

  const timeText = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
  const dayNum = String(now.getDate()).padStart(2, '0');
  const monthName = now.toLocaleDateString('en-US', { month: 'long' }).toUpperCase();
  const year = now.getFullYear();

  const dayKey = `${year}-${String(now.getMonth() + 1).padStart(2, '0')}-${dayNum}`;

  return {
    timeText,
    dateLine: `${weekday} · ${dayNum} ${monthName} ${year}`,
    dayOfMonth: now.getDate(),
    isNight,
    dayKey,
  };
}

export function useLiveClock(): LiveTimeState {
  const [state, setState] = useState<LiveTimeState>(() => computeTimeState(new Date()));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setState(computeTimeState(new Date()));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return state;
}
