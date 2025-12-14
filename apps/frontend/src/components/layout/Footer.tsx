export function Footer() {
  return (
    <>
      <section className="cta">
        <h2>Pronto para entrar na partida?</h2>
        <p>Junte-se a milhares de gamers agora</p>
        <button className="btn btn-primary btn-large" type="button">
          Jogue Agora
        </button>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Discordia</h4>
            <p>A plataforma número 1 para gamers.</p>
          </div>
          <div className="footer-section">
            <h4>Links</h4>
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Games</a>
              </li>
              <li>
                <a href="#">Community</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contato</h4>
            <p>Email: contact@discordia.com</p>
            <p>Discord: Discordia#0000</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Discordia. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}


