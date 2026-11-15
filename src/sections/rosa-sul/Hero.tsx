import { Icon } from '@/components/Icon'

import { quoteHref } from '@/components/whatsapp'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="main-banner" id="top">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="owl-carousel owl-banner">
              <div className="item item-1">
                <div className="header-text">
                  <span className="category">Nítiva</span>
                  <h1 id="hero-title">Higienização de estofados e tapetes</h1>
                  <p>Limpeza de sofás, poltronas, colchões e tapetes. Envie uma foto pelo WhatsApp para pedir um orçamento.</p>
                  <div className="buttons">
                    <div className="main-button">
                      <a className="quote-cta" href={quoteHref('Higienização de estofados e tapetes')} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
                    </div>
                    <div className="icon-button">
                      <a href="#services"><Icon name="play" /> Ver serviços</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item item-2">
                <div className="header-text">
                  <h2>Limpeza de sofás e poltronas</h2>
                  <p>Assentos, braços e costuras acumulam resíduos com o uso. Mostre as áreas que precisam de atenção ao pedir seu orçamento.</p>
                  <div className="buttons">
                    <div className="main-button">
                      <a className="quote-cta" href={quoteHref('Higienização de sofás e poltronas')} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
                    </div>
                    <div className="icon-button">
                      <a href="#courses"><Icon name="play" /> Ver resultados</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="item item-3">
                <div className="header-text">
                  <h2>Higienização de tapetes</h2>
                  <p>A limpeza ajuda a remover a sujeira entre as fibras. Informe as medidas aproximadas para facilitar a avaliação.</p>
                  <div className="buttons">
                    <div className="main-button">
                      <a className="quote-cta" href={quoteHref('Higienização de tapetes')} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
                    </div>
                    <div className="icon-button">
                      <a href="#faq"><Icon name="play" /> Como funciona</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
