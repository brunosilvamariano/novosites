import { Icon } from '@/components/Icon'

export function Services() {
  return (
    <section aria-label="Serviços" className="services section" id="services">
      <h2 className="visually-hidden">Serviços</h2>
      <div className="container">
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
                  <a className="quote-cta" href="#contact"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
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
                  <a className="quote-cta" href="#contact"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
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
                  <a className="quote-cta" href="#contact"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
