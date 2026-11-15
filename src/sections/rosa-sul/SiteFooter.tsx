const socialProfiles = [
  {
    name: 'Instagram',
    href: process.env.NITIVA_INSTAGRAM_URL?.trim(),
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: process.env.NITIVA_FACEBOOK_URL?.trim(),
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.2-1.5 1.6-1.5H17V4a17 17 0 0 0-2.4-.2c-2.4 0-4.1 1.5-4.1 4.2v2H8v3h2.5v8H14Z" />
      </svg>
    ),
  },
]

const footerLinks = [
  ['Serviços', '#services', 'M4 7h16M4 12h16M4 17h10'],
  ['Resultados', '#courses', 'M4 19V5h16v14H4Zm0-3 5-5 4 4 3-3 4 4'],
  ['Quando higienizar', '#team', 'M5 17v2m14-2v2M6 12V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M5 17h14a1 1 0 0 0 1-1v-3a2 2 0 0 0-4 0v1H8v-1a2 2 0 0 0-4 0v3a1 1 0 0 0 1 1Z'],
  ['Como contratar', '#events', 'M8 6H5v14h14V6h-3m-8-2h8v4H8V4Zm0 10 2 2 5-5'],
  ['Avaliações', '#avaliacoes', 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z'],
  ['Contato', '#contact', 'M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5ZM9 11h7m-7 3h4'],
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <div className="footer-company">
            <img src="/nitiva.svg" width="44" height="44" alt="" />
            <p><strong>Nítiva Higienização</strong><small>Todos os direitos reservados.</small></p>
          </div>
          <ul className="footer-social">
            {socialProfiles.map(({ name, href, icon }) => (
              <li key={name}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>{icon}</a>
                ) : (
                  <span role="img" aria-label={`${name} indisponível`}>{icon}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <nav className="footer-navigation" aria-label="Navegação do rodapé">
          <ul>
            {footerLinks.map(([label, href, path]) => (
              <li key={href}>
                <a href={href}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={path} />
                  </svg>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="footer-credit" href="https://brunomarianosilva.com.br/" target="_blank" rel="noopener noreferrer">
          <svg className="footer-credit-mark" width="36" height="40" viewBox="0 0 38 40" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M3 2h8v14a11 11 0 1 1-8 10.6V2Zm11 21a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/>
            <path d="m30 1 1.8 5.2L37 8l-5.2 1.8L30 15l-1.8-5.2L23 8l5.2-1.8L30 1Z"/>
          </svg>
          <span className="footer-credit-text">
            <span className="footer-credit-label">Desenvolvido com ❤️ por</span>
            <strong>Bruno Mariano</strong>
          </span>
        </a>
      </div>
    </footer>
  )
}
