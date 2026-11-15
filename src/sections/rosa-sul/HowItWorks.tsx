import { Icon } from '@/components/Icon'

import { whatsappHref } from '@/components/whatsapp'

export function HowItWorks() {
  return (
    <section aria-labelledby="events-title" className="section events" id="events">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="section-heading">
              <p className="section-eyebrow"><img src="/scholar/assets/images/water-drop.svg" width="16" height="16" alt="" />Seu orçamento</p>
              <h2 id="events-title">Como contratar</h2>
              <p>Tenha uma foto da peça e o endereço do atendimento em mãos para pedir seu orçamento pelo WhatsApp.</p>
            </div>
          </div>
          <div className="col-lg-12 col-md-6">
            <div className="item">
              <div className="row">
                <div className="col-lg-3">
                  <div className="image">
                    <img src="/images/servico-estofados.webp" alt="" width="1440" height="1080" loading="lazy" decoding="async" />
                  </div>
                </div>
                <div className="col-lg-9">
                  <ul>
                    <li>
                      <span className="category">Primeiro contato</span>
                      <h3>Envie uma foto</h3>
                    </li>
                    <li><span>Enquadramento</span><h6>Peça inteira</h6></li><li><span>Detalhe:</span><h6>Medidas</h6></li><li><span>Retorno:</span><h6>WhatsApp</h6></li>
                  </ul>
                  <a href={whatsappHref('Olá, equipe da Nítiva! Quero enviar uma foto da peça para avaliação.')} target="_blank" rel="noopener noreferrer" className="step-whatsapp" aria-label="Conversar no WhatsApp (nova aba)"><Icon name="whatsapp" /></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-12 col-md-6">
            <div className="item">
              <div className="row">
                <div className="col-lg-3">
                  <div className="image">
                    <img src="/images/servico-colchao.webp" alt="" width="1440" height="1080" loading="lazy" decoding="async" />
                  </div>
                </div>
                <div className="col-lg-9">
                  <ul>
                    <li>
                      <span className="category">Avaliação</span>
                      <h3>Receba o orçamento</h3>
                    </li>
                    <li><span>Material</span><h6>Tipo de tecido</h6></li><li><span>Detalhe:</span><h6>Estado da peça</h6></li><li><span>Proposta</span><h6>Valor do serviço</h6></li>
                  </ul>
                  <a href={whatsappHref('Olá, equipe da Nítiva! Quero saber quais informações vocês precisam para calcular o orçamento.')} target="_blank" rel="noopener noreferrer" className="step-whatsapp" aria-label="Conversar no WhatsApp (nova aba)"><Icon name="whatsapp" /></a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-12 col-md-6">
            <div className="item">
              <div className="row">
                <div className="col-lg-3">
                  <div className="image">
                    <img src="/images/servico-tapetes.webp" alt="" width="1440" height="1080" loading="lazy" decoding="async" />
                  </div>
                </div>
                <div className="col-lg-9">
                  <ul>
                    <li>
                      <span className="category">Agendamento</span>
                      <h3>Combine o atendimento</h3>
                    </li>
                    <li><span>Dia</span><h6>Data combinada</h6></li><li><span>Detalhe:</span><h6>Horário</h6></li><li><span>Retorno:</span><h6>Confirmação</h6></li>
                  </ul>
                  <a href={whatsappHref('Olá, equipe da Nítiva! Quero consultar os horários disponíveis para atendimento.')} target="_blank" rel="noopener noreferrer" className="step-whatsapp" aria-label="Conversar no WhatsApp (nova aba)"><Icon name="whatsapp" /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
