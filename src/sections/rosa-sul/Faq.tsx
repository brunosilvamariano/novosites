import { Icon } from '@/components/Icon'

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="section about-us" id="faq">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 offset-lg-1">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    Como pedir um orçamento?
                  </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                  <div className="accordion-body">Envie uma foto da peça inteira pelo WhatsApp e informe o bairro do atendimento.</div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    O que enviar junto com a foto?
                  </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                  <div className="accordion-body">Informe o tipo de peça, as medidas aproximadas e se há manchas que exigem atenção.</div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    Quanto tempo a peça leva para secar?
                  </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                  <div className="accordion-body">O tempo varia conforme o tecido e a ventilação. Peça uma estimativa para a sua peça antes de agendar.</div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFour">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                    Posso pedir orçamento para várias peças?
                  </button>
                </h2>
                <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                  <div className="accordion-body">Sim. Envie uma foto de cada peça para que o orçamento considere todo o serviço.</div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-5 align-self-center">
            <div className="section-heading">
              <p className="section-eyebrow"><img src="/scholar/assets/images/water-drop.svg" width="16" height="16" alt="" />Perguntas frequentes</p>
              <h2 id="faq-title">Do orçamento à secagem</h2>
              <p>Veja quais informações ajudam no orçamento e o que pode influenciar o tempo de secagem.</p>
              <div className="main-button">
                <a className="quote-cta" href="#contact"><Icon name="whatsapp" /><span>Pedir orçamento</span></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
