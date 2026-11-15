export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-company">
          <img src="/nitiva.svg" width="44" height="44" alt="" />
          <p><strong>Nítiva Higienização</strong><small>Todos os direitos reservados.</small></p>
        </div>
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
