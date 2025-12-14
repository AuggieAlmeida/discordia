export function About() {
  return (
    <section className="about" id="about">
      <div className="container about-wrapper">
        <div className="about-media">
          <div className="about-card">
            <img src="/imagem-esquerda.png" alt="Sobre - ilustração" />
          </div>
        </div>
        <div className="about-content">
          <h2 className="about-title">
            <span>Sobre</span> Nós
          </h2>
          <p className="about-subtitle">
            Um projeto <span>feito para durar.</span>
          </p>

          <p className="about-paragraph">
            <strong className="highlight">O Discordia nasceu da frustração.</strong> Cansamos de
            servidores que desaparecem, onde o lag é constante, o admin abusa e as regras não são
            justas.
          </p>
          <p className="about-paragraph">
            Por isso, nosso projeto é diferente. Somos gerenciados por uma liderança dedicada com{' '}
            <span className="accent">
              foco absoluto em qualidade técnica, moderação justa e transparência total.
            </span>
          </p>
          <p className="about-paragraph">
            Aqui, <span className="primary">seu tempo é valorizado.</span>
          </p>

          <div className="about-cta">
            <a href="#" className="btn btn-primary btn-large">
              <i className="fab fa-discord" />
              &nbsp; Acesse nosso Discord
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


