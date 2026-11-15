export function GoogleReviews() {
  return (
    <section className="section fun-facts google-reviews" aria-labelledby="google-reviews-title">
      <div className="container">
        <div className="google-reviews-content">
          <div className="google-reviews-heading">
            <img className="google-reviews-icon" src="/scholar/assets/images/google-g.svg" width="40" height="40" alt="" />
            <div>
              <h2 id="google-reviews-title">A Nítiva no Google</h2>
              <p>Prévia de como as avaliações podem aparecer no site.</p>
            </div>
          </div>
          <div className="google-reviews-score">
            <strong>4,9 de 5 <span aria-hidden="true">★</span></strong>
            <span>38 avaliações · Exemplo fictício</span>
          </div>
          <a className="google-reviews-link" href="#avaliacoes">Ver exemplos de avaliações</a>
        </div>
      </div>
    </section>
  )
}
