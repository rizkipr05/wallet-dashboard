export default function Features() {
    const items = [
      { icon:"🔐", title:"Clerk Authentication", desc:"Google / Email magic link. Ready-made UI that just works." },
      { icon:"🦊", title:"MetaMask Connect", desc:"Wagmi injected connector with robust error handling." },
      { icon:"🪙", title:"ETH & ERC-20", desc:"Read native ETH and arbitrary tokens with one hook." },
      { icon:"💾", title:"Profile Metadata", desc:"Persist wallet to Clerk public metadata safely." },
      { icon:"🧱", title:"Gating-ready", desc:"Extend to NFT/Token gating or SIWE when needed." },
      { icon:"⚡", title:"Vite + React", desc:"Fast DX, hot reload, minimal setup, JSX components." },
    ];
  
    return (
      <section id="features" className="container" style={{ padding:"36px 0" }}>
        <h2 style={{ fontSize:28, marginBottom:12 }}>Features</h2>
        <p className="muted" style={{ marginBottom:18 }}>Everything you need to kickstart a hybrid Web2 + Web3 app.</p>
        <div className="grid grid-3">
          {items.map((f,i)=>(
            <div key={i} className="card">
              <div style={{ fontSize:24, marginBottom:8 }}>{f.icon}</div>
              <div style={{ fontWeight:800, marginBottom:6 }}>{f.title}</div>
              <div className="muted">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  