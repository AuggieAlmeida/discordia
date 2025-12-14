export function Hero() {
  return (
    <section className="hero-background" id="home">
      <div className="hero container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span>Bem-vindo ao </span>
            Discordia
          </h1>
          <p className="hero-copy">
            O Discordia é um projeto profissional com
            <br />
            <span>infraestrutura dedicada, staff ativa</span>
            e uma
            <br />
            <span>política de monetização justa.</span>
            <br />
            <span>Encontre sua nova casa.</span>
          </p>
          <div className="btns-cta">
            <div className="card-container">
              <div className="card-background">
                <a
                  className="btn image-btn btn-primary"
                  href="https://discord.com/invite/3fQFr96V2S"
                  title="Entrar no Discord"
                >
                  <i className="fab fa-discord" />
                  &nbsp;Entrar no Discord
                </a>
              </div>
            </div>

            <div className="card-container">
              <div className="card-background">
                <a className="btn image-btn btn-secondary" href="#" title="Nossos servidores">
                  <i className="fas fa-server" />
                  &nbsp;Nossos Servidores
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img src="/BGlogo-fundo.png" className="bg-logo-background" alt="Background" />
          <img src="/BGlogo.png" className="bg-logo-main" alt="Main Logo" />
        </div>
      </div>
    </section>
  );
}


