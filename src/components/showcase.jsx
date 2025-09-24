export default function Showcase(){
    return (
      <section id="showcase" className="container" style={{ padding:"18px 0 8px" }}>
        <div className="card" style={{ overflow:"hidden" }}>
          <div style={{
            display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:18, alignItems:"center"
          }}>
            <div>
              <h3 style={{ marginTop:0 }}>Clean, responsive, and extensible</h3>
              <p className="muted">
                The dashboard page uses wagmi hooks to connect MetaMask, read balances, and store wallet to Clerk.
                The landing page is pure CSS—no Tailwind required—yet fully responsive.
              </p>
              <a href="#cta" className="btn" style={{ textDecoration:"none" }}>Open dashboard</a>
            </div>
            <div className="card" style={{ background:"rgba(255,255,255,.03)", borderStyle:"dashed" }}>
              <div className="muted" style={{ textAlign:"center" }}>
                Put your app preview / screenshot here
              </div>
              <div style={{ height:180, borderRadius:12, marginTop:10,
                background:"linear-gradient(135deg,#7c5cff33,#22c55e33)",
                border:"1px dashed #2c3550"
              }}/>
            </div>
          </div>
        </div>
      </section>
    );
  }
  