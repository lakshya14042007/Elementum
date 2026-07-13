const pillColors = {
  sage: 'bg-sage',
  blush: 'bg-blush',
  coral: 'bg-coral/20',
}

function Scribble() {
  return (
    <svg viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M2 9.5C22 3 46 2 62 6.5C80 11.5 100 4 118 8"
        fill="none"
        stroke="#e75a3d"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Highlight({ runs }) {
  return (
    <>
      {runs.map((run, i) => {
        if (run.accent === 'scribble') {
          return (
            <span className="underline-scribble" key={i}>
              {run.text}
              <Scribble />
            </span>
          )
        }
        if (run.accent && pillColors[run.accent]) {
          return (
            <span
              key={i}
              className={`${pillColors[run.accent]} px-2 rounded-full`}
            >
              {run.text}
            </span>
          )
        }
        return <span key={i}>{run.text}</span>
      })}
    </>
  )
}
