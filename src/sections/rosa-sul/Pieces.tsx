import { quoteHref } from '@/components/whatsapp'

export function Pieces() {
  return (
    <section className="team section" id="team" aria-labelledby="pieces-title">
      <div className="container">
        <div className="section-heading text-center">
          <p className="section-eyebrow"><img src="/scholar/assets/images/water-drop.svg" width="16" height="16" alt="" />Cuidados com as peças</p>
          <h2 id="pieces-title">Quando vale a pena higienizar?</h2>
          <p>Alguns sinais aparecem nas áreas que você mais usa. Se identificou algum deles, mande uma foto pelo WhatsApp para avaliarmos a peça.</p>
        </div>
        <div className="row pieces-grid">
          <div className="col-lg-3 col-md-6">
            <div className="team-member">
              <div className="main-content">
                <img src="/images/servico-estofados.webp" alt="" width="1440" height="1080" loading="lazy" decoding="async" />
                <p className="piece-description">Sofás marcados após derramamentos</p>
                <h3>Manchas no assento</h3>
                <div className="piece-social"><a className="piece-whatsapp" href={quoteHref('Higienização de sofá')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento para sofás no WhatsApp"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.2-4.2a8.5 8.5 0 1 1 15.8-4.5Z"/><path fill="currentColor" stroke="none" d="M9.55 7.6c-.23-.52-.45-.57-.71-.58h-.43c-.21 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49 0 1.46 1.07 2.88 1.22 3.08.15.2 2.09 3.19 5.06 4.33 2.47.95 2.98.56 3.52.51.54-.05 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35l-1.94-.94c-.28-.1-.48-.15-.68.15-.2.3-.77.95-.94 1.15-.18.2-.36.22-.66.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52Z" transform="translate(2.2 2.2) scale(.8)"/></svg></a></div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member">
              <div className="main-content">
                <img src="/images/servico-colchao.webp" alt="" width="1440" height="1080" loading="lazy" decoding="async" />
                <p className="piece-description">Sinais na superfície ou nas costuras</p>
                <h3>Marcas de uso no colchão</h3>
                <div className="piece-social"><a className="piece-whatsapp" href={quoteHref('Higienização de colchão')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento para colchões no WhatsApp"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.2-4.2a8.5 8.5 0 1 1 15.8-4.5Z"/><path fill="currentColor" stroke="none" d="M9.55 7.6c-.23-.52-.45-.57-.71-.58h-.43c-.21 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49 0 1.46 1.07 2.88 1.22 3.08.15.2 2.09 3.19 5.06 4.33 2.47.95 2.98.56 3.52.51.54-.05 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35l-1.94-.94c-.28-.1-.48-.15-.68.15-.2.3-.77.95-.94 1.15-.18.2-.36.22-.66.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52Z" transform="translate(2.2 2.2) scale(.8)"/></svg></a></div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member">
              <div className="main-content">
                <img src="/images/servico-tapetes.webp" alt="" width="1440" height="1080" loading="lazy" decoding="async" />
                <p className="piece-description">Resíduos nos tapetes de áreas de passagem</p>
                <h3>Sujeira entre as fibras</h3>
                <div className="piece-social"><a className="piece-whatsapp" href={quoteHref('Higienização de tapete')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento para tapetes no WhatsApp"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.2-4.2a8.5 8.5 0 1 1 15.8-4.5Z"/><path fill="currentColor" stroke="none" d="M9.55 7.6c-.23-.52-.45-.57-.71-.58h-.43c-.21 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49 0 1.46 1.07 2.88 1.22 3.08.15.2 2.09 3.19 5.06 4.33 2.47.95 2.98.56 3.52.51.54-.05 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35l-1.94-.94c-.28-.1-.48-.15-.68.15-.2.3-.77.95-.94 1.15-.18.2-.36.22-.66.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52Z" transform="translate(2.2 2.2) scale(.8)"/></svg></a></div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="team-member">
              <div className="main-content">
                <img src="/images/cadeira-caramelo.webp" alt="" width="1440" height="1080" loading="lazy" decoding="async" />
                <p className="piece-description">Marcas nas áreas de maior contato da poltrona</p>
                <h3>Encardido nos braços</h3>
                <div className="piece-social"><a className="piece-whatsapp" href={quoteHref('Higienização de poltrona')} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento para poltronas no WhatsApp"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.2-4.2a8.5 8.5 0 1 1 15.8-4.5Z"/><path fill="currentColor" stroke="none" d="M9.55 7.6c-.23-.52-.45-.57-.71-.58h-.43c-.21 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49 0 1.46 1.07 2.88 1.22 3.08.15.2 2.09 3.19 5.06 4.33 2.47.95 2.98.56 3.52.51.54-.05 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35l-1.94-.94c-.28-.1-.48-.15-.68.15-.2.3-.77.95-.94 1.15-.18.2-.36.22-.66.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52Z" transform="translate(2.2 2.2) scale(.8)"/></svg></a></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
