const JAMES_CREDENTIALS = [
  "Operations & Execution",
  "Business Development",
  "Partnership Strategy",
  "Project Delivery",
  "Northern Rivers, NSW",
];

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export function JamesHarvey() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#080808",
      display: "flex",
      alignItems: "center",
      padding: "48px 32px",
      fontFamily: "'Outfit', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%" }}>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 48 }}>
          <p style={{
            color: "#FFBF00",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 40,
          }}>
            The Operator
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 64, alignItems: "center" }}>

            {/* Photo */}
            <div style={{
              position: "relative",
              borderRadius: 16,
              overflow: "hidden",
              aspectRatio: "4/5",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}>
              <img
                src="https://cc44265e-3ce2-4ade-8afd-9a13488c2320-00-22v7jp8tik9y5.riker.replit.dev/images/james-harvey.jpeg"
                alt="James Harvey"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", filter: "grayscale(100%)", opacity: 0.9 }}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(8,8,8,0.6) 0%, transparent 60%)"
              }} />
            </div>

            {/* Bio */}
            <div>
              <h3 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 72,
                fontWeight: 500,
                color: "#ffffff",
                lineHeight: 1.05,
                marginBottom: 8,
              }}>
                James Harvey
              </h3>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: "#FFBF00",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 32,
              }}>
                Operations Director · Northern Rivers, NSW
              </p>

              <div style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 32, fontSize: 16 }}>
                <p style={{ marginBottom: 16 }}>
                  James is the operational backbone of Taking Flight — the person who turns strategy into execution. With a sharp commercial instinct and a track record of getting things done, he bridges the gap between big-picture vision and the day-to-day reality of building businesses.
                </p>
                <p style={{ marginBottom: 16 }}>
                  He brings deep experience in business development, partnership strategy, and project delivery — ensuring that the ventures and founders Taking Flight works with have the operational rigour required to move fast and grow sustainably.
                </p>
                <p>
                  Grounded in the Northern Rivers and connected across industry, James is the steady hand that keeps every engagement on track and on target.
                </p>
              </div>

              {/* Credential tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
                {JAMES_CREDENTIALS.map((cred) => (
                  <span key={cred} style={{
                    padding: "6px 12px",
                    borderRadius: 9999,
                    fontSize: 11,
                    fontFamily: "'JetBrains Mono', monospace",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.5)",
                  }}>
                    {cred}
                  </span>
                ))}
              </div>

              <a
                href="https://www.linkedin.com/in/james-harvey-1b06bb28/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#ffffff",
                  textDecoration: "none",
                }}
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
