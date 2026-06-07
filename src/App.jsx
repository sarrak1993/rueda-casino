import { useState } from "react";

const figures = [
  {
    id: 1,
    name: "Dile Que No",
    level: 1,
    description: "Figure de base incontournable. Le leader guide la partenaire devant lui en faisant un paso básico, puis la ramène de l'autre côté. C'est la figure qui remet tout le monde en position après chaque enchainement.",
    tips: "Toujours revenir à cette figure entre deux enchainements. Garder le bras tendu mais souple.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+dile+que+no",
    category: "Base",
    emoji: "↩️"
  },
  {
    id: 2,
    name: "Enchufla",
    level: 1,
    description: "La partenaire tourne sous le bras levé du leader pendant que celui-ci effectue un demi-tour. Figure très fréquente en Rueda, souvent appelée par le cantante.",
    tips: "Le leader doit lever le bras suffisamment tôt. La partenaire tourne sur place sans se déplacer.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+enchufla",
    category: "Base",
    emoji: "🔄"
  },
  {
    id: 3,
    name: "Vacílala",
    level: 1,
    description: "Le leader envoie la partenaire faire un tour complet sur elle-même, puis la récupère. Figure élégante qui met en valeur la partenaire.",
    tips: "Le leader doit donner l'impulsion au bon moment — ni trop tôt, ni trop tard. La partenaire garde les bras légers.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+vacilala",
    category: "Tours",
    emoji: "💃"
  },
  {
    id: 4,
    name: "Sombrero",
    level: 2,
    description: "Le leader passe le bras par-dessus la tête de la partenaire comme un 'chapeau' (sombrero), puis effectue une rotation pour se retrouver face à face. Figure très visuelle.",
    tips: "Bien maîtriser Enchufla avant d'aborder cette figure. Le bras reste souple pour ne pas gêner la rotation.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+sombrero",
    category: "Intermédiaire",
    emoji: "🎩"
  },
  {
    id: 5,
    name: "Exhibe",
    level: 2,
    description: "Le couple effectue une série de mouvements stylistiques libres — 'exhibition'. Le leader guide mais laisse de la liberté à la partenaire pour s'exprimer.",
    tips: "C'est le moment de montrer son style ! Profitez-en pour ajouter des ornements et du jeu de bras.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+exhibe",
    category: "Style",
    emoji: "✨"
  },
  {
    id: 6,
    name: "Guapea",
    level: 1,
    description: "Le mouvement de base de la salsa Casino cubaine. Les deux partenaires se font face, bras tendus, et effectuent le paso básico en se repoussant légèrement.",
    tips: "C'est la figure de repos et d'attente. Gardez le rythme et attendez la prochaine figure du cantante.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+guapea",
    category: "Base",
    emoji: "🤝"
  },
  {
    id: 7,
    name: "Dame",
    level: 1,
    description: "Échange de partenaires en Rueda ! Le leader envoie sa partenaire au couple suivant dans le cercle. Figure emblématique de la Rueda de Casino.",
    tips: "Le mouvement se fait dans le sens du cercle. Souriez à votre nouvelle partenaire !",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+dame",
    category: "Rueda",
    emoji: "➡️"
  },
  {
    id: 8,
    name: "Arriba",
    level: 2,
    description: "Variante de Dame où le leader envoie sa partenaire deux couples en avant au lieu d'un. Nécessite une bonne coordination dans tout le groupe.",
    tips: "Bien écouter le cantante pour ne pas confondre avec Dame. Anticiper le déplacement plus long.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+arriba",
    category: "Rueda",
    emoji: "⏩"
  },
  {
    id: 9,
    name: "Mentira",
    level: 2,
    description: "Fausse sortie — le leader fait semblant d'envoyer la partenaire puis la retient. Crée un effet de surprise élégant.",
    tips: "Le timing est crucial. La partenaire ne doit pas anticiper la retenue pour que l'effet soit réussi.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+mentira",
    category: "Intermédiaire",
    emoji: "😏"
  },
  {
    id: 10,
    name: "Ochenta",
    level: 3,
    description: "Figure avancée à 80 temps. Enchaînement complexe qui combine plusieurs éléments : tours, passages de bras et changements de position. Figure spectaculaire en groupe.",
    tips: "Décomposer la figure en plusieurs parties. Ne pas essayer de l'apprendre d'un coup.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+ochenta",
    category: "Avancé",
    emoji: "🔥"
  },
  {
    id: 11,
    name: "Siete",
    level: 2,
    description: "Le leader guide la partenaire en dessinant un '7' avec leurs bras. Figure fluide qui demande une bonne coordination.",
    tips: "Visualiser le chiffre 7 aide à mémoriser le trajet des bras. Mouvements souples et continus.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+siete",
    category: "Intermédiaire",
    emoji: "7️⃣"
  },
  {
    id: 12,
    name: "Abanico",
    level: 2,
    description: "La partenaire s'ouvre comme un éventail (abanico). Le leader la fait pivoter en arc de cercle tout en maintenant une prise des deux mains.",
    tips: "Le leader contrôle la vitesse de l'éventail. La partenaire garde les pieds proches et les bras légers.",
    youtube: "https://www.youtube.com/results?search_query=rueda+casino+abanico",
    category: "Intermédiaire",
    emoji: "🌀"
  },
];

const categories = ["Toutes", "Base", "Tours", "Rueda", "Intermédiaire", "Style", "Avancé"];
const levels = { 1: "Débutant", 2: "Intermédiaire", 3: "Avancé" };
const levelColors = { 1: "#00C896", 2: "#F59E0B", 3: "#EF4444" };

const levelDots = (level) =>
  [1, 2, 3].map((i) => (
    <span
      key={i}
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: i <= level ? levelColors[level] : "rgba(255,255,255,0.2)",
        marginRight: 3,
      }}
    />
  ));

export default function RuedaApp() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [selected, setSelected] = useState(null);

  const filtered = figures.filter((f) => {
    const matchSearch =
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "Toutes" || f.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#0F0A1E", fontFamily: "'Georgia', serif", color: "#F0E6D3" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #8B1A1A 0%, #C0392B 40%, #E74C3C 70%, #F39C12 100%)",
        padding: "48px 24px 32px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 20% 80%, rgba(255,200,0,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,100,0,0.15) 0%, transparent 50%)",
        }} />
        <div style={{ fontSize: 48, marginBottom: 8 }}>💃🕺</div>
        <h1 style={{
          fontSize: "clamp(28px, 6vw, 52px)",
          fontWeight: 900,
          letterSpacing: "-1px",
          margin: 0,
          textShadow: "2px 4px 12px rgba(0,0,0,0.4)",
          fontFamily: "'Georgia', serif",
        }}>
          Rueda de Casino
        </h1>
        <p style={{ margin: "8px 0 0", opacity: 0.9, fontSize: 16, letterSpacing: 2, textTransform: "uppercase", fontFamily: "sans-serif" }}>
          Guide des figures
        </p>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px" }}>
        {/* Search */}
        <div style={{ position: "relative", marginBottom: 20 }}>
          <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 18 }}>🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher une figure..."
            style={{
              width: "100%",
              padding: "14px 16px 14px 46px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.07)",
              color: "#F0E6D3",
              fontSize: 16,
              outline: "none",
              boxSizing: "border-box",
              fontFamily: "sans-serif",
            }}
          />
        </div>

        {/* Category filter */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: "7px 16px",
                borderRadius: 20,
                border: "1px solid rgba(255,255,255,0.15)",
                background: category === cat ? "#C0392B" : "rgba(255,255,255,0.07)",
                color: "#F0E6D3",
                cursor: "pointer",
                fontSize: 13,
                fontFamily: "sans-serif",
                fontWeight: category === cat ? 700 : 400,
                transition: "all 0.2s",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Count */}
        <p style={{ fontFamily: "sans-serif", fontSize: 13, opacity: 0.5, marginBottom: 16 }}>
          {filtered.length} figure{filtered.length > 1 ? "s" : ""}
        </p>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {filtered.map((fig) => (
            <div
              key={fig.id}
              onClick={() => setSelected(fig)}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16,
                padding: "20px",
                cursor: "pointer",
                transition: "transform 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(192,57,43,0.2)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <span style={{ fontSize: 28 }}>{fig.emoji}</span>
                <span style={{
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: 8,
                  padding: "3px 10px",
                  fontSize: 11,
                  fontFamily: "sans-serif",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  opacity: 0.7,
                }}>{fig.category}</span>
              </div>
              <h3 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 700 }}>{fig.name}</h3>
              <div style={{ marginBottom: 10 }}>
                {levelDots(fig.level)}
                <span style={{ fontSize: 11, fontFamily: "sans-serif", opacity: 0.6, marginLeft: 4, color: levelColors[fig.level] }}>
                  {levels[fig.level]}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, opacity: 0.7, fontFamily: "sans-serif", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {fig.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.75)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: 16, zIndex: 100,
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#1A0F2E",
              border: "1px solid rgba(192,57,43,0.4)",
              borderRadius: 20,
              padding: "32px",
              maxWidth: 520,
              width: "100%",
              maxHeight: "85vh",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <span style={{ fontSize: 40 }}>{selected.emoji}</span>
              <button
                onClick={() => setSelected(null)}
                style={{ background: "none", border: "none", color: "#F0E6D3", cursor: "pointer", fontSize: 22, opacity: 0.6 }}
              >✕</button>
            </div>

            <h2 style={{ margin: "0 0 6px", fontSize: 28 }}>{selected.name}</h2>
            <div style={{ marginBottom: 20 }}>
              {levelDots(selected.level)}
              <span style={{ fontSize: 13, fontFamily: "sans-serif", marginLeft: 6, color: levelColors[selected.level] }}>
                {levels[selected.level]}
              </span>
              <span style={{
                marginLeft: 12,
                background: "rgba(255,255,255,0.1)",
                borderRadius: 8, padding: "2px 10px",
                fontSize: 11, fontFamily: "sans-serif",
                letterSpacing: 1, textTransform: "uppercase", opacity: 0.6,
              }}>{selected.category}</span>
            </div>

            <div style={{ marginBottom: 20 }}>
              <p style={{ fontFamily: "sans-serif", fontSize: 15, lineHeight: 1.7, opacity: 0.85, margin: 0 }}>
                {selected.description}
              </p>
            </div>

            <div style={{
              background: "rgba(192,57,43,0.1)",
              border: "1px solid rgba(192,57,43,0.25)",
              borderRadius: 12, padding: "14px 16px", marginBottom: 24,
            }}>
              <p style={{ margin: "0 0 4px", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, opacity: 0.5, fontFamily: "sans-serif" }}>💡 Conseil</p>
              <p style={{ margin: 0, fontFamily: "sans-serif", fontSize: 14, lineHeight: 1.6, opacity: 0.9 }}>
                {selected.tips}
              </p>
            </div>

            <a
              href={selected.youtube}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                background: "#C0392B",
                color: "white",
                textDecoration: "none",
                borderRadius: 12,
                padding: "13px 20px",
                fontFamily: "sans-serif",
                fontWeight: 700,
                fontSize: 15,
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#A93226"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#C0392B"}
            >
              ▶ Voir des vidéos sur YouTube
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
