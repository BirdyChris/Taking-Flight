import './_group.css';

const VENTURES = [
  {
    name: "Patent Machine",
    status: "Active",
    tag: "AI · IP",
    description: "Prepares structured Australian-style provisional patent draft packages for attorney handoff.",
    detail: "Live product",
    linkLabel: "patent-machine.onrender.com",
    brand: "#E8622A",
  },
  {
    name: "GridCortex",
    status: "Active",
    tag: "AI · Energy",
    description: "AI-enabled intelligence for distributed energy infrastructure. Smart monitoring and decision support for modern energy networks.",
    detail: "Live product",
    linkLabel: "gridcortex.tech",
    brand: "#00D4A8",
  },
  {
    name: "Privileged AI",
    status: "In Development",
    tag: "AI · Enterprise",
    description: "Secure, governed AI access for enterprises and high-trust environments — without sacrificing control or compliance.",
    detail: "In development",
    linkLabel: "privileged-ai.onrender.com",
    brand: "#4F7CDB",
  },
  {
    name: "Protected Payment",
    status: "In Development",
    tag: "Fintech · Security",
    description: "Conditional settlement and dispute handling for crypto payments — before funds become final.",
    detail: "In development",
    linkLabel: "protected-payment.replit.app",
    brand: "#4ADE80",
  },
  {
    name: "TripWyre",
    status: "In Development",
    tag: "Security · SaaS",
    description: "Behaviour-based monitoring for Google Drive. Flags unusual access patterns and alerts you before data is exposed.",
    detail: "Beta · Invite only",
    linkLabel: "tripwyre.onrender.com",
    brand: "#8B5CF6",
  },
  {
    name: "ThoroughProof",
    status: "In Development",
    tag: "Web3 · Racing",
    description: "The immutable standard for wagering integrity. Every bet becomes a unique, credential-bound token with a complete lifecycle.",
    detail: "Pilot stage",
    linkLabel: "thorough-proof.replit.app",
    brand: "#F97316",
  },
];

export function AccentBorder() {
  return (
    <div style={{ background: 'hsl(0,0%,3%)', minHeight: '100vh', padding: '48px 40px', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ marginBottom: '40px' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#FFBF00', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Variant A — Accent Border
          </p>
          <h2 style={{ fontSize: '36px', fontWeight: 500, color: 'hsl(0,0%,98%)', lineHeight: 1.1 }}>
            Brand colour as left-border accent + subtle tint
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {VENTURES.map((v) => {
            const isActive = v.status === 'Active';
            const brandRgb = hexToRgb(v.brand);
            return (
              <div
                key={v.name}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: `1px solid rgba(255,255,255,0.06)`,
                  background: brandRgb
                    ? `linear-gradient(135deg, rgba(${brandRgb},0.07) 0%, hsl(0,0%,6%) 60%)`
                    : 'hsl(0,0%,6%)',
                  borderLeft: `3px solid ${v.brand}`,
                  transition: 'all 0.3s',
                  position: 'relative',
                }}
              >
                <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>

                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                        <div style={{
                          width: '7px', height: '7px', borderRadius: '50%',
                          background: isActive ? v.brand : 'rgba(255,255,255,0.3)',
                          boxShadow: isActive ? `0 0 6px ${v.brand}` : 'none',
                        }} />
                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '11px',
                          color: isActive ? v.brand : 'rgba(255,255,255,0.4)',
                          letterSpacing: '0.05em',
                        }}>
                          {v.status}
                        </span>
                      </div>
                      <h4 style={{ fontSize: '20px', fontWeight: 500, color: 'hsl(0,0%,98%)', lineHeight: 1.2 }}>
                        {v.name}
                      </h4>
                    </div>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '999px',
                      fontSize: '11px',
                      fontFamily: "'JetBrains Mono', monospace",
                      background: brandRgb ? `rgba(${brandRgb},0.12)` : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${v.brand}40`,
                      color: v.brand,
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}>
                      {v.tag}
                    </span>
                  </div>

                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, flex: 1 }}>
                    {v.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: 'rgba(255,255,255,0.3)' }}>
                      {v.detail}
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 500, color: v.brand }}>
                      {v.linkLabel} ↗
                    </span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

function hexToRgb(hex: string): string | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : null;
}
