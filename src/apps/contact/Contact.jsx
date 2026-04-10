const links = [
  { icon: "🐙", label: "GitHub", value: "github.com/alexchen", url: "https://github.com" },
  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/alexchen", url: "#" },
  { icon: "✉️", label: "Email", value: "alex@alexchen.dev", url: "mailto:alex@alexchen.dev" },
  { icon: "🌐", label: "Website", value: "alexchen.dev", url: "#" },
  { icon: "🐦", label: "Twitter / X", value: "@alexchen_dev", url: "#" },
  { icon: "💰", label: "Fiverr", value: "fiverr.com/alexchen", url: "#" },
];

const Contact = ({ os }) => {
  const isWin = os === "windows";

  return (
    <div
      className="flex-1 overflow-y-auto p-6"
      style={{ background: isWin ? "#1e1e2e" : "#2a2a2a", color: "#e2e8f0" }}
    >
      <div className="mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Get in Touch</h1>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
          I'm always happy to chat about projects, opportunities, or just say hi!
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <a>
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              textDecoration: "none",
              cursor: "pointer",
            }},
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.09)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
            }}
          
            <span style={{ fontSize: 24, width: 32, textAlign: "center" }}>{link.icon}</span>
            <div className="flex-1">
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {link.label}
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", marginTop: 2 }}>
                {link.value}
              </div>
            </div>
            <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 14 }}>↗</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Contact;