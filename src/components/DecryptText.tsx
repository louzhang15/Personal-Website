import { useEffect, useMemo, useState } from 'react';

type DecryptTextProps = {
  value: string;
  trigger: number;
};

const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_[]';

export function DecryptText({ value, trigger }: DecryptTextProps) {
  const [frame, setFrame] = useState(value);
  const chars = useMemo(() => value.split(''), [value]);

  useEffect(() => {
    let tick = 0;
    const interval = window.setInterval(() => {
      tick += 1;
      setFrame(
        chars
          .map((char, index) => {
            if (char === ' ') return ' ';
            return index < tick ? char : glyphs[(index + tick) % glyphs.length];
          })
          .join(''),
      );

      if (tick > chars.length + 3) {
        window.clearInterval(interval);
        setFrame(value);
      }
    }, 28);

    return () => window.clearInterval(interval);
  }, [chars, trigger, value]);

  return <span>{frame}</span>;
}
