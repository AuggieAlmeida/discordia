export function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fa-solid fa-users" />
            </div>
            <div className="feature-text">
              <h3>+150 Membros</h3>
              <p>Membros ativos e comunidade sempre online.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fa-solid fa-trophy" />
            </div>
            <div className="feature-text">
              <h3>Torneios todo mês</h3>
              <p>Participe de competições e ganhe prêmios incríveis.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fa-solid fa-shield-halved" />
            </div>
            <div className="feature-text">
              <h3>Moderação Ativa</h3>
              <p>Regras claras e equipe presente para um ambiente seguro.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


