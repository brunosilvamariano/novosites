import { Icon } from '@/components/Icon'

import { quoteHref } from '@/components/whatsapp'

export function Services() {
  return (
    <section aria-labelledby="services-title" className="services section" id="services">
      <div className="container">
        <div className="section-heading services-heading">
          <p className="section-eyebrow"><img src="/scholar/assets/images/water-drop.svg" width="16" height="16" alt="" />Serviços</p>
          <h2 id="services-title">Higienização para cada tipo de peça</h2>
          <p>Escolha a peça que você quer limpar. Para pedir um orçamento, envie uma foto e informe o bairro do atendimento.</p>
        </div>
        <div className="row">
          <div className="col-lg-4 col-md-6">
            <div className="service-item">
              <div className="icon">
                <img src="/scholar/assets/images/service-sofa.svg" alt="" width="86" height="86" />
              </div>
              <div className="main-content">
                <h3>Sofás e poltronas</h3>
                <p>Higienização de assentos, encostos e braços, com atenção às costuras e ao tipo de tecido.</p>
                <div className="main-button">
                  <a className="quote-cta" href={quoteHref('Higienização de sofás e poltronas')} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item">
              <div className="icon">
                <img src="/scholar/assets/images/service-tapete.svg" alt="" width="86" height="86" />
              </div>
              <div className="main-content">
                <h3>Tapetes</h3>
                <p>Limpeza para remover poeira e resíduos acumulados nas fibras.</p>
                <div className="main-button">
                  <a className="quote-cta" href={quoteHref('Higienização de tapetes')} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item">
              <div className="icon">
                <img src="/scholar/assets/images/service-colchao.svg" alt="" width="86" height="86" />
              </div>
              <div className="main-content">
                <h3>Colchões</h3>
                <p>Limpeza da superfície e das costuras do colchão, onde se acumulam resíduos do dia a dia.</p>
                <div className="main-button">
                  <a className="quote-cta" href={quoteHref('Higienização de colchões')} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
