const STARS = [
  { top: '8%', left: '12%', delay: '0s', size: 12 },
  { top: '14%', left: '84%', delay: '0.8s', size: 14 },
  { top: '28%', left: '6%', delay: '1.6s', size: 10 },
  { top: '34%', left: '92%', delay: '0.4s', size: 11 },
  { top: '52%', left: '15%', delay: '2.1s', size: 9 },
  { top: '62%', left: '88%', delay: '1.2s', size: 13 },
  { top: '78%', left: '9%', delay: '2.5s', size: 10 },
  { top: '86%', left: '82%', delay: '0.6s', size: 12 },
];

const PETALS = [
  { left: '7%', delay: '0s', duration: '14s' },
  { left: '22%', delay: '3.2s', duration: '16s' },
  { left: '44%', delay: '6.5s', duration: '13s' },
  { left: '68%', delay: '2.0s', duration: '15s' },
  { left: '86%', delay: '5.1s', duration: '17s' },
];

export function FloatingDecorations({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {STARS.map((star, idx) => (
        <svg
          key={`star-${idx}`}
          viewBox="0 0 24 24"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
          className="absolute animate-twinkle"
        >
          <path
            d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
            fill={dark ? '#E8CA87' : '#D6A0B5'}
            fillOpacity={dark ? 0.78 : 0.55}
          />
        </svg>
      ))}

      {PETALS.map((petal, idx) => (
        <div
          key={`petal-${idx}`}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
          className="absolute -top-6 animate-petal"
        >
          <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
            <path
              d="M8 1C12 1 15 4.2 14.5 8.5C14 11.8 10.2 13.2 8 13C5.8 13.2 2 11.5 1.5 8C1 4 4.2 1 8 1Z"
              fill={idx % 2 === 0 ? '#F7DCE8' : '#E8DDF8'}
              fillOpacity="0.82"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
