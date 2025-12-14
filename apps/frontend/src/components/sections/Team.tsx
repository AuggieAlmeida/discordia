"use client";

export function Team() {
  const teamMembers = [
    {
      id: 1,
      name: "Augusto Almeida",
      role: "Founder & Lead Developer",
      avatar: "AA",
      type: "owner",
    },
    {
      id: 2,
      name: "Mariana Gomes",
      role: "Head de Comunidade",
      avatar: "MG",
      type: "admin",
    },
    {
      id: 3,
      name: "Rafael Lima",
      role: "Ops & Infrastructure",
      avatar: "RL",
      type: "moderator",
    },
  ];

  return (
    <section className="team" id="team">
      <div className="container">
        <div className="section-header">
          <h2>
            Nossa <span>Equipe</span>
          </h2>
          <p>Conheça quem mantém o projeto funcionando</p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className={`team-card ${member.type}`}>
              <div className="team-avatar">{member.avatar}</div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
