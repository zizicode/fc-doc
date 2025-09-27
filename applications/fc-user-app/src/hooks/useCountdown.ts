import { useEffect, useState } from 'react';

type CountdownUnit = {
  label: string;
  value: string;
};

interface Countdown {
  days: CountdownUnit;
  hours: CountdownUnit;
  minutes: CountdownUnit;
  seconds: CountdownUnit;
}

const ZERO_COUNTDOWN: Countdown = {
  days:    { label: 'Días', value: '00' },
  hours:   { label: 'Horas', value: '00' },
  minutes: { label: 'Minutos', value: '00' },
  seconds: { label: 'Segundos', value: '00' },
};

export function useCountdown(timemap: string | null): Countdown {
  const [countdown, setCountdown] = useState<Countdown>(ZERO_COUNTDOWN);

  useEffect(() => {
    if (!timemap) return setCountdown(ZERO_COUNTDOWN);

    const targetDate = new Date(timemap).getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = targetDate - now;

      if (isNaN(targetDate) || diff <= 0) {
        setCountdown(ZERO_COUNTDOWN);
        return false;
      }

      const seconds = Math.floor((diff / 1000) % 60);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const hours = Math.floor((diff / 1000 / 60 / 60) % 24);
      const days = Math.floor(diff / 1000 / 60 / 60 / 24);

      setCountdown({
        days:    { label: 'Días', value: String(days).padStart(2, '0') },
        hours:   { label: 'Horas', value: String(hours).padStart(2, '0') },
        minutes: { label: 'Minutos', value: String(minutes).padStart(2, '0') },
        seconds: { label: 'Segundos', value: String(seconds).padStart(2, '0') },
      });

      return true;
    };

    updateCountdown(); // primer render

    const interval = setInterval(() => {
      const isActive = updateCountdown();
      if (!isActive) clearInterval(interval); // detiene si ya pasó
    }, 1000);

    return () => clearInterval(interval);
  }, [timemap]);

  return countdown;
}
