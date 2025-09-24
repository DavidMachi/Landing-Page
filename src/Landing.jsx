import React, { useState, useEffect } from "react";
import "./Landing.css";

export default function Landing() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    consent: false,
  });

  const IUBENDA_POLICY_ID = 21909296; // <-- sostituisci col tuo ID reale
  const LEAD_ENDPOINT = "https://formspree.io/f/xandwkzg"; // endpoint Formspree
  const ENABLE_DOUBLE_OPT_IN_NOTE = true;

  // Carica script ufficiale Iubenda
  useEffect(() => {
    setYear(new Date().getFullYear());

    const script = document.createElement("script");
    script.src = "https://cdn.iubenda.com/iubenda.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const showMessage = (type, text) => {
    setMessage({ type, text });
  };

  const sendLead = async (payload) => {
    if (!LEAD_ENDPOINT) {
      await new Promise((r) => setTimeout(r, 600));
      return { ok: true, simulated: true };
    }
    const res = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Invio non riuscito");
    return res.json().catch(() => ({ ok: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.name || !formData.email.includes("@") || !formData.consent) {
      showMessage("err", "Controlla i campi obbligatori.");
      return;
    }

    try {
      await sendLead({
        ...formData,
        source: window.location.href,
        ts: new Date().toISOString(),
      });
      const note = ENABLE_DOUBLE_OPT_IN_NOTE
        ? ""
        : "";
      showMessage("ok", "Richiesta inviata con successo." + note);
      setFormData({ name: "", email: "", consent: false });
    } catch (err) {
      showMessage("err", "Errore durante l'invio. Riprova.");
    }
  };

  return (
    <div className="container">
      {/* HEADER */}
      <header>
        <div className="brand">
          <div className="logo">LP</div>
          <div>
            <div style={{ fontWeight: 800 }}>NomeBrand</div>
            <div style={{ color: "var(--muted)", fontSize: "12px" }}>
              Landing con iubenda integrato
            </div>
          </div>
        </div>
        <nav>
          <a href="#benefit">Perché noi</a>
          <a href="#contatti">Contatti</a>
          <a className="btn" href="#cta">Inizia</a>
        </nav>
      </header>

      {/* HERO */}
      <main>
        <section className="hero" id="cta">
          <div>
            <div className="pill">GDPR Ready</div>
            <h1>
              Raccogli lead in modo semplice
              <br />
              <span className="highlight">con consenso gestito da iubenda</span>
            </h1>
            <p>
              Modulo minimale: nome + email. Consenso, cookie e policy sono
              gestiti dall'ecosistema iubenda. Nessun database da mantenere.
            </p>

            <div className="card" style={{ marginTop: "16px", maxWidth: 520 }}>
              <form className="lead" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="name">Nome *</label>
                  <input
                    className="input"
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    minLength={2}
                    placeholder="Il tuo nome"
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email *</label>
                  <input
                    className="input"
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    placeholder="esempio@mail.com"
                  />
                </div>
                <label className="consent">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) =>
                      setFormData({ ...formData, consent: e.target.checked })
                    }
                    required
                  />
                  <span>
                    Dichiaro di aver letto la{" "}
                    <a
                      href={`https://www.iubenda.com/privacy-policy/${IUBENDA_POLICY_ID}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="iubenda-white iubenda-embed"
                      title="Privacy Policy"
                    >
                      Privacy Policy
                    </a>{" "}
                    e acconsento al trattamento dei dati.
                  </span>
                </label>
                <button className="btn submit" type="submit">
                  Iscriviti
                </button>
                {message && (
                  <div
                    className={`notice ${message.type === "ok" ? "ok" : "err"}`}
                  >
                    {message.text}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* BENEFIT */}
        <section id="benefit" className="grid">
          <div className="benefit">
            <h3>Zero DB</h3>
            <p>
              Il consenso è registrato da iubenda. Puoi inviare i lead
              direttamente a Mailchimp, HubSpot o Google Sheets.
            </p>
          </div>
          <div className="benefit">
            <h3>Compliance</h3>
            <p>
              Cookie banner, privacy policy e registro consensi centralizzati e
              aggiornati.
            </p>
          </div>
          <div className="benefit">
            <h3>Velocità</h3>
            <p>
              Deployment rapido: basta inserire gli ID di iubenda e l'endpoint
              del tuo CRM.
            </p>
          </div>
        </section>

        {/* CONTATTI */}
        <section id="contatti" className="card">
          <h3 style={{ marginTop: 0 }}>Hai domande?</h3>
          <p className="notice">
            Scrivi a <a href="mailto:hello@example.com">hello@example.com</a>
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div>© {year} NomeBrand — Tutti i diritti riservati.</div>
          <div>
            <a
              href={`https://www.iubenda.com/privacy-policy/${IUBENDA_POLICY_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="iubenda-white iubenda-embed"
              title="Privacy Policy"
            >
              Privacy Policy
            </a>{" "}
            ·{" "}
            <a
              href={`https://www.iubenda.com/privacy-policy/${IUBENDA_POLICY_ID}/cookie-policy`}
              target="_blank"
              rel="noopener noreferrer"
              className="iubenda-white iubenda-embed"
              title="Cookie Policy"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
