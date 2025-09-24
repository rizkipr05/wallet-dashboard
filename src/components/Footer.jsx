export default function Footer(){
    return (
      <footer className="container" style={{ padding:"28px 0 40px" }}>
        <hr className="hr" />
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
          <div className="muted">© {new Date().getFullYear()} ChainDesk</div>
          <div className="muted" style={{ display:"flex", gap:14 }}>
            <a href="#features" className="nav-link">Features</a>
            <a href="#how" className="nav-link">How it works</a>
            <a href="#cta" className="nav-link">Get started</a>
          </div>
        </div>
      </footer>
    );
  }
  