type IconName = 'whatsapp' | 'play' | 'search'

export function Icon({ name }: { name: IconName }) {
  return (
    <i className={`site-icon icon-${name}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none">
        {name === 'whatsapp' && (
          <>
            <path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.2-4.2a8.5 8.5 0 1 1 15.8-4.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path fill="currentColor" d="M9 7.6c-.3-.5-.8-.5-1.2-.2-.8.5-1.1 1.6-.7 2.6 1 2.6 3.1 4.7 5.8 5.7 1 .4 2 .2 2.6-.5.3-.4.4-.9.1-1.2l-2.1-1c-.3-.1-.5 0-.7.2l-.5.6a7 7 0 0 1-3-3l.5-.6c.2-.2.2-.5.1-.7Z" />
          </>
        )}
        {name === 'play' && <path fill="currentColor" d="M6 4.8a1 1 0 0 1 1.5-.9l12 7.2a1 1 0 0 1 0 1.8l-12 7.2a1 1 0 0 1-1.5-.9Z" />}
        {name === 'search' && <path d="m20 20-4-4m1.5-5.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
      </svg>
    </i>
  )
}
