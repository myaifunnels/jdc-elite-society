export function EliteMark({ className, id }: { className?: string; id: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#0d36d9" />
          <stop offset="1" stopColor="#5b8cff" />
        </linearGradient>
        <linearGradient id={`${id}-g`} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#b8860b" />
          <stop offset=".55" stopColor="#f5c542" />
          <stop offset="1" stopColor="#fff0b0" />
        </linearGradient>
      </defs>
      <path d="M150.6 37.4A80 80 0 1 1 100 20" fill="none" stroke={`url(#${id}-b)`} strokeWidth="14" strokeLinecap="round" />
      <path
        fill={`url(#${id}-g)`}
        d="M100 46C104 86 114 96 154 100C114 104 104 114 100 154C96 114 86 104 46 100C86 96 96 86 100 46ZM156 14C157.6 30 162 34.4 178 36C162 37.6 157.6 42 156 58C154.4 42 150 37.6 134 36C150 34.4 154.4 30 156 14Z"
      />
    </svg>
  );
}

export function EliteLogo({ id }: { id: string }) {
  return (
    <span className="el-logo">
      <EliteMark id={id} />
      <span>
        <b>
          Elite <i>Life</i>
        </b>
        <small>International</small>
      </span>
    </span>
  );
}
