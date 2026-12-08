export default function SocialMark({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    Facebook: (
      <path
        fill="currentColor"
        d="M13.9 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7a22 22 0 0 0-2.4-.1c-2.5 0-4.2 1.5-4.2 4.3v2H7.7V13h2.8v8Z"
      />
    ),
    LinkedIn: (
      <g fill="currentColor">
        <circle cx="5.5" cy="5.8" r="1.8" />
        <path d="M4 9h3v11H4Zm5.5 0h3v1.6c.8-1.3 2-1.9 3.6-1.9 2.8 0 4 1.7 4 4.8V20H17v-6c0-1.6-.4-2.6-1.9-2.6-1.6 0-2.4 1-2.4 2.7V20H9.5Z" />
      </g>
    ),
    YouTube: (
      <>
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M4.2 5.9C2.5 6.3 2 8.1 2 12c0 4 .5 5.7 2.2 6.1 3.8 1 11.8 1 15.6 0C21.5 17.7 22 16 22 12c0-3.9-.5-5.7-2.2-6.1-3.8-1-11.8-1-15.6 0ZM10 8.6v6.8l6-3.4Z"
        />
      </>
    ),
    Instagram: (
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.9" r=".8" fill="currentColor" stroke="none" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-mark">
      {paths[name]}
    </svg>
  );
}
