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
    brandDark: "#7A2A0A",
  },
  {
    name: "GridCortex",
    status: "Active",
    tag: "AI · Energy",
    description: "AI-enabled intelligence for distributed energy infrastructure. Smart monitoring and decision support for modern energy networks.",
    detail: "Live product",
    linkLabel: "gridcortex.tech",
    brand: "#00D4A8",
    brandDark: "#004D3D",
  },
  {
    name: "Privileged AI",
    status: "In Development",
    tag: "AI · Enterprise",
    description: "Secure, governed AI access for enterprises and high-trust environments — without sacrificing control or compliance.",
    detail: "In development",
    linkLabel: "privileged-ai.onrender.com",
    brand: "#4F7CDB",
    brandDark: "#1A2F5E",
  },
  {
    name: "Protected Payment",
    status: "In Development",
    tag: "Fintech · Security",
    description: "Conditional settlement and dispute handling for crypto payments — before funds become final.",
    detail: "In development",
    linkLabel: "protected-payment.replit.app",
    brand: "#4ADE80",
    brandDark: "#1A4D30",
  },
  {
    name: "TripWyre",
    status: "In Development",
    tag: "Security · SaaS",
    description: "Behaviour-based monitoring for Google Drive. Flags unusual access patterns and alerts you before data is exposed.",
    detail: "Beta · Invite only",
    linkLabel: "tripwyre.onrender.com",
    brand: "#8B5CF6",
    brandDark: "#2D1B5E",
  },
  {
    name: "ThoroughProof",
    status: "In Development",
    tag: "Web3 · Racing",
    description: "The immutable standard for wagering integrity. Every bet becomes a unique, credential-bound token with a complete lifecycle.",
    detail: "Pilot stage",
    linkLabel: "thorough-proof.replit.app",
    brand: "#F97316",
    brandDark: "#5C2A05",
  },
];

export function ColourHeader() {
  return (
    <div style={{ background: 'hsl(0,0%,3%)', minHeight: '100vh', padding: '48px 40px', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ marginBottom: '40px' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#FFBF00', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Variant B — Colour Header Band
          </p>
          <h2 style={{ fontSize: '36px', fontWeight: 500, color: 'hsl(0,0%,98%)', lineHeight: 1.1 }}>
            Brand colour as bold card header with gradient depth
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {VENTURES.map((v) => {
            const isActive = v.status === 'Active';
            return (
              <div
                key={v.name}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: `1px solid rgba(255,255,255,0.06)`,
                  background: 'hsl(0,0%,6%)',
                }}
              >
                {/* Coloured header band */}
                <div style={{
                  background: `linear-gradient(135deg, ${v.brand} 0%, ${v.brandDark} 100%)`,
                  padding: '20px 24px',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {/* Subtle texture overlay */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.12) 0%, transparent 60%)',
                  }} />
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                    <div>
                      <h4 style={{ fontSize: '20px', fontWeight: 600, color: '#fff', lineHeight: 1.2, marginBottom: '4px', textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                        {v.name}
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <div style={{
                          width: '6px', height: '6px', borderRadius: '50%',
                          background: isActive ? '#fff' : 'rgba(255,255,255,0.5)',
                        }} />
                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '10px',
                          color: isActive ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.65)',
                          letterSpacing: '0.05em',
                        }}>
                          {v.status}
                        </span>
                      </div>
                    </div>
                    <span style={{
                      padding: '3px 10px',
                      borderRadius: '999px',
                      fontSize: '10px',
                      fontFamily: "'JetBrains Mono', monospace",
                      background: 'rgba(0,0,0,0.25)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      color: 'rgba(255,255,255,0.9)',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                      backdropFilter: 'blur(4px)',
                    }}>
                      {v.tag}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                  <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, flex: 1 }}>
                    {v.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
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
