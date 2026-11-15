import { Icon } from '@/components/Icon'

export function SiteHeader() {
  return (
    <header className="header-area header-sticky">
      <div className="container">
          <div className="row">
              <div className="col-12">
                  <nav className="main-nav" aria-label="Navegação principal">
                      <a href="#top" className="logo" aria-label="Nítiva Higienização, voltar ao topo">
                          <img src="/nitiva.svg" width="38" height="38" alt="" /><span className="brand-name">Nítiva <small>Higienização</small></span>
                      </a>
                      <div className="search-input">
                        <form id="search" action="#">
                          <input type="search" aria-label="Buscar serviços" placeholder="Buscar serviços" id='searchText' name="searchKeyword" />
                          <Icon name="search" />
                        </form>
                      </div>
                      <ul className="nav" id="site-navigation">
                        
                        <li className="scroll-to-section"><a href="#services">Serviços</a></li>
                        <li className="scroll-to-section"><a href="#courses">Resultados</a></li>
                        <li className="scroll-to-section"><a href="#team">Peças atendidas</a></li>
                        <li className="scroll-to-section"><a href="#events">Como contratar</a></li>
                        <li className="scroll-to-section nav-quote-item">
                          <a className="nav-quote" href="#contact">
                            <Icon name="whatsapp" /><span>Pedir orçamento</span>
                          </a>
                        </li>
                    </ul>   
                      <button type='button' className='menu-trigger' aria-label='Menu' aria-controls='site-navigation' aria-expanded='false'>
                          <span aria-hidden='true'></span>
                      </button>
                      </nav>
              </div>
          </div>
      </div>
    </header>
  )
}
