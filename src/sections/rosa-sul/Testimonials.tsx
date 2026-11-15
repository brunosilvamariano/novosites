export function Testimonials() {
  return (
    <section className="section testimonials" id="avaliacoes" aria-labelledby="testimonial-title">
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <div className="owl-carousel owl-testimonials">
              <div className="item">
                <div className="review-stars" role="img" aria-label="5 de 5 estrelas">★★★★★</div>
                <blockquote><p>“Combinei o horário pelo WhatsApp e me explicaram como cuidar do sofá enquanto o tecido secava. Gostei da atenção com os braços e as costuras.”</p></blockquote>
                <div className="author">
                  <img src="/images/cliente-sofas-provisorio.webp" width="200" height="200" alt="" loading="lazy" decoding="async" />
                  <span className="category">Higienização de sofá · Exemplo fictício</span>
                  <h3>Marcelo R.</h3>
                </div>
              </div>
              <div className="item">
                <div className="review-stars" role="img" aria-label="5 de 5 estrelas">★★★★★</div>
                <blockquote><p>“Mandei as medidas e a foto do tapete e recebi um orçamento claro. Eles explicaram o que dava para fazer nas áreas mais gastas.”</p></blockquote>
                <div className="author">
                  <img src="/images/cliente-tapetes-provisorio.webp" width="200" height="200" alt="" loading="lazy" decoding="async" />
                  <span className="category">Higienização de tapete · Exemplo fictício</span>
                  <h3>Juliana M.</h3>
                </div>
              </div>
              <div className="item">
                <div className="review-stars" role="img" aria-label="5 de 5 estrelas">★★★★★</div>
                <blockquote><p>“Antes da limpeza, me avisaram como preparar a poltrona. Depois do serviço, orientaram quanto tempo eu deveria esperar para voltar a usá-la.”</p></blockquote>
                <div className="author">
                  <img src="/images/cliente-preparacao-provisorio.webp" width="200" height="200" alt="" loading="lazy" decoding="async" />
                  <span className="category">Higienização de poltrona · Exemplo fictício</span>
                  <h3>Renata L.</h3>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-5 align-self-center">
            <div className="section-heading">
              <p className="section-eyebrow"><img src="/scholar/assets/images/google-g.svg" width="16" height="16" alt="" />Google</p>
              <h2 id="testimonial-title">Avaliações de clientes</h2>
              <p>Exemplos de como as avaliações serão exibidas quando os dados do perfil da Nítiva no Google estiverem disponíveis.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
