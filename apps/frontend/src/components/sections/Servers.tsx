"use client";

import { useState, useEffect } from "react";

const SERVERS_DATA = [
  {
    id: 1,
    name: "PvP Competitivo",
    description: "Ranked, ligas e torneios oficiais. Infraestrutura de alta performance.",
    members: 1250,
    status: "online",
    image: "/servers/pvp-competitive.jpg",
  },
  {
    id: 2,
    name: "Roleplay Adulto",
    description: "Comunidade adulta com regras firmes e staff dedicado.",
    members: 890,
    status: "online",
    image: "/servers/roleplay.jpg",
  },
  {
    id: 3,
    name: "Casual & Social",
    description: "Eventos semanais, canais de voz ativos e comunidade amigável.",
    members: 2100,
    status: "online",
    image: "/servers/casual.jpg",
  },
  {
    id: 4,
    name: "Torneios",
    description: "Servidor dedicado para competições e eventos especiais.",
    members: 450,
    status: "online",
    image: "/servers/tournaments.jpg",
  },
];

export function Servers() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SERVERS_DATA.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const next = () => {
    setCurrent((prev) => (prev + 1) % SERVERS_DATA.length);
    setAutoPlay(false);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + SERVERS_DATA.length) % SERVERS_DATA.length);
    setAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrent(index);
    setAutoPlay(false);
  };

  const visibleServers = [
    SERVERS_DATA[current],
    SERVERS_DATA[(current + 1) % SERVERS_DATA.length],
    SERVERS_DATA[(current + 2) % SERVERS_DATA.length],
  ];

  return (
    <section className="servers" id="servers">
      <div className="container">
        <div className="section-header">
          <h2>
            <span>Nossos</span> Servidores
          </h2>
          <p>Explore a diversidade de comunidades disponíveis</p>
        </div>

        <div className="carousel-wrapper">
          <div className="carousel-container">
            <div className="carousel-track">
              {visibleServers.map((server) => (
                <div key={server?.id} className="carousel-slide">
                  <div className="server-card-modern">
                    {/* Card Header with Status */}
                    <div className="card-header">
                      <div className="server-status">
                        <span className={`status-badge status-${server?.status}`}>
                          {server?.status === "online" ? "🟢 Online" : "🔴 Offline"}
                        </span>
                        <span className="member-count">👥 {server?.members.toLocaleString('en-US')}</span>
                      </div>
                    </div>

                    {/* Card Image */}
                    <div className="card-image">
                      <img src={server?.image} alt={server?.name} />
                      <div className="card-overlay" />
                    </div>

                    {/* Card Content */}
                    <div className="card-content">
                      <h3 className="card-title">{server?.name}</h3>
                      <p className="card-description">{server?.description}</p>

                      <div className="card-footer">
                        <a href="#" className="btn btn-primary btn-sm">
                          Entrar no Servidor
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <button
            className="carousel-control carousel-control-prev"
            onClick={prev}
            aria-label="Previous servers"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            className="carousel-control carousel-control-next"
            onClick={next}
            aria-label="Next servers"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Carousel Indicators */}
          <div className="carousel-indicators">
            {SERVERS_DATA.map((_, idx) => (
              <button
                key={idx}
                className={`indicator ${idx === current ? "active" : ""}`}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to server ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Auto-play Toggle */}
        <div className="carousel-settings">
          <button
            className="btn-toggle-autoplay"
            onClick={() => setAutoPlay(!autoPlay)}
            title={autoPlay ? "Pausar rotação" : "Retomar rotação"}
          >
            {autoPlay ? "⏸ Pausar" : "▶ Reproduzir"}
          </button>
        </div>
      </div>
    </section>
  );
}
