const googleReviewUrl = process.env.GOOGLE_REVIEW_URL?.trim()
const exampleReviews = [
  {
    name: 'Marcelo R.',
    service: 'Higienização de sofá',
    photo: '/images/cliente-sofas-provisorio.webp',
    message: 'Combinei o horário pelo WhatsApp e a equipe me explicou como cuidar do sofá enquanto o tecido secava. Gostei da atenção aos braços e às costuras.',
  },
  {
    name: 'Juliana M.',
    service: 'Higienização de tapete',
    photo: '/images/cliente-tapetes-provisorio.webp',
    message: 'Enviei as medidas e uma foto do tapete. O orçamento veio com tudo explicado, inclusive o que dava para fazer nas áreas mais gastas.',
  },
  {
    name: 'Renata L.',
    service: 'Higienização de poltrona',
    photo: '/images/cliente-preparacao-provisorio.webp',
    message: 'Antes da visita, me orientaram sobre como preparar a poltrona. Depois, explicaram quanto tempo eu precisava esperar para voltar a usar a peça.',
  },
]

export function Testimonials() {
  const reviewButtonContent = (
    <>
      <img src="/scholar/assets/images/google-g.svg" width="18" height="18" alt="" />
      <span>Deixar uma avaliação</span>
    </>
  )

  return (
    <section className="section testimonials" id="avaliacoes" aria-labelledby="testimonial-title">
      <div className="container">
        <div className="row gy-4 gy-lg-0">
          <div className="col-lg-5 order-lg-2 align-self-center">
            <div className="section-heading">
              <p className="section-eyebrow"><img src="/scholar/assets/images/google-g.svg" width="16" height="16" alt="" />Google</p>
              <h2 id="testimonial-title">Avalie seu atendimento</h2>
              <p>Já contratou a Nítiva? Conte no Google como foi sua experiência com a equipe e o serviço.</p>
              {googleReviewUrl ? (
                <a className="google-review-cta" href={googleReviewUrl} target="_blank" rel="noopener noreferrer">
                  {reviewButtonContent}
                </a>
              ) : (
                <button className="google-review-cta" type="button" disabled>
                  {reviewButtonContent}
                </button>
              )}
            </div>
          </div>
          <div className="col-lg-7 order-lg-1">
            <p className="review-preview-label">Prévia dos depoimentos</p>
            <div className="owl-carousel owl-testimonials">
              {exampleReviews.map(({ name, service, photo, message }) => (
                <div className="item" key={name}>
                  <div className="review-stars">
                    <img className="review-google-icon" src="/scholar/assets/images/google-g.svg" width="24" height="24" alt="" />
                    <span aria-hidden="true">★★★★★</span>
                  </div>
                  <blockquote><p>“{message}”</p></blockquote>
                  <div className="author">
                    <img src={photo} width="200" height="200" alt="" loading="lazy" decoding="async" />
                    <span className="category">{service}</span>
                    <h3>{name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
