import { Icon } from '@/components/Icon'

import { quoteHref } from '@/components/whatsapp'

export function Results() {
  return (
    <section className="section courses" id="courses" aria-labelledby="results-title">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="section-heading">
              <p className="section-eyebrow"><img src="/scholar/assets/images/water-drop.svg" width="16" height="16" alt="" />Resultados</p>
              <h2 id="results-title">Galeria de higienização e proteção</h2>
              <p>Explore as imagens ilustrativas por tipo de peça ou veja como a água se comporta sobre um tecido impermeabilizado.</p>
            </div>
          </div>
        </div>
        <ul className="event_filter">
          <li>
            <a className="is_active" href="#!" data-filter="*">Tudo</a>
          </li>
          <li>
            <a href="#!" data-filter=".design">Estofados</a>
          </li>
          <li>
            <a href="#!" data-filter=".development">Colchões</a>
          </li>
          <li>
            <a href="#!" data-filter=".wordpress">Tapetes</a></li><li><a href="#!" data-filter=".impermeabilizacao">Impermeabilização</a>
          </li>
        </ul>
        <div className="row event_box">
          <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer design">
            <div className="events_item">
              <div className="thumb">
                <a href="/images/servico-estofados.webp" target="_blank" rel="noopener noreferrer"><img src="/images/servico-estofados.webp" alt="Higienização em andamento no assento de um sofá" width="1440" height="1080" loading="lazy" decoding="async" /></a>
                <span className="category">Estofados</span>
                <span className="gallery-service-icon" aria-hidden="true"><img src="/scholar/assets/images/service-sofa.svg" alt="" width="32" height="32" /></span>
              </div>
              <div className="down-content">
                <span className="author">Higienização de estofados</span>
                <h3>Sofá de tecido</h3>
                <div className="main-button gallery-quote"><a className="quote-cta" href={quoteHref('Higienização de sofá de tecido')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento: Sofá de tecido"><Icon name="whatsapp" /><span>Pedir orçamento</span></a></div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer development">
            <div className="events_item">
              <div className="thumb">
                <a href="/images/servico-colchao.webp" target="_blank" rel="noopener noreferrer"><img src="/images/servico-colchao.webp" alt="Higienização da superfície do colchão" width="1440" height="1080" loading="lazy" decoding="async" /></a>
                <span className="category">Colchões</span>
                <span className="gallery-service-icon" aria-hidden="true"><img src="/scholar/assets/images/service-colchao.svg" alt="" width="32" height="32" /></span>
              </div>
              <div className="down-content">
                <span className="author">Higienização de colchões</span>
                <h3>Limpeza de colchão</h3>
                <div className="main-button gallery-quote"><a className="quote-cta" href={quoteHref('Higienização de colchão')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento: Limpeza de colchão"><Icon name="whatsapp" /><span>Pedir orçamento</span></a></div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer wordpress">
            <div className="events_item">
              <div className="thumb">
                <a href="/images/servico-tapetes.webp" target="_blank" rel="noopener noreferrer"><img src="/images/servico-tapetes.webp" alt="Limpeza profissional das fibras de um tapete" width="1440" height="1080" loading="lazy" decoding="async" /></a>
                <span className="category">Tapetes</span>
                <span className="gallery-service-icon" aria-hidden="true"><img src="/scholar/assets/images/service-tapete.svg" alt="" width="32" height="32" /></span>
              </div>
              <div className="down-content">
                <span className="author">Higienização de tapetes</span>
                <h3>Tapete de fibras</h3>
                <div className="main-button gallery-quote"><a className="quote-cta" href={quoteHref('Higienização de tapete de fibras')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento: Tapete de fibras"><Icon name="whatsapp" /><span>Pedir orçamento</span></a></div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer wordpress">
            <div className="events_item">
              <div className="thumb">
                <a href="/images/tapete-cinza.webp" target="_blank" rel="noopener noreferrer"><img src="/images/tapete-cinza.webp" alt="Comparação ilustrativa em um tapete cinza" width="1440" height="1080" loading="lazy" decoding="async" /></a>
                <span className="category">Tapetes</span>
                <span className="gallery-service-icon" aria-hidden="true"><img src="/scholar/assets/images/service-tapete.svg" alt="" width="32" height="32" /></span>
              </div>
              <div className="down-content">
                <span className="author">Higienização de tapetes</span>
                <h3>Tapete de sala</h3>
                <div className="main-button gallery-quote"><a className="quote-cta" href={quoteHref('Higienização de tapete de sala')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento: Tapete de sala"><Icon name="whatsapp" /><span>Pedir orçamento</span></a></div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer design">
            <div className="events_item">
              <div className="thumb">
                <a href="/images/sofa-azul.webp" target="_blank" rel="noopener noreferrer"><img src="/images/sofa-azul.webp" alt="Comparação ilustrativa em um sofá azul de três lugares" width="1440" height="1080" loading="lazy" decoding="async" /></a>
                <span className="category">Estofados</span>
                <span className="gallery-service-icon" aria-hidden="true"><img src="/scholar/assets/images/service-sofa.svg" alt="" width="32" height="32" /></span>
              </div>
              <div className="down-content">
                <span className="author">Higienização de estofados</span>
                <h3>Sofá de três lugares</h3>
                <div className="main-button gallery-quote"><a className="quote-cta" href={quoteHref('Higienização de sofá de três lugares')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento: Sofá de três lugares"><Icon name="whatsapp" /><span>Pedir orçamento</span></a></div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 align-self-center mb-30 event_outer impermeabilizacao">
            <div className="events_item">
              <div className="thumb">
                <a href="/images/servico-protecao.webp" target="_blank" rel="noopener noreferrer"><img src="/images/servico-protecao.webp" alt="Imagem ilustrativa de proteção de tecido" width="1440" height="1080" loading="lazy" decoding="async" /></a>
                <span className="category">Impermeabilização</span>
                <span className="gallery-service-icon" aria-hidden="true"><img src="/scholar/assets/images/service-impermeabilizacao.svg" alt="" width="32" height="32" /></span>
              </div>
              <div className="down-content">
                <span className="author">Proteção de tecidos</span>
                <h3>Impermeabilização de estofados</h3>
                <div className="main-button gallery-quote"><a className="quote-cta" href={quoteHref('Impermeabilização de estofados')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento: Impermeabilização de estofados"><Icon name="whatsapp" /><span>Pedir orçamento</span></a></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
