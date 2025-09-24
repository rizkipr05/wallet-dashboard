export default function HowItWorks(){
    const steps = [
      {n:1, t:"Sign in with Clerk", d:"Use Google or email to create your Web2 identity."},
      {n:2, t:"Connect MetaMask", d:"Authorize the app to read your wallet address."},
      {n:3, t:"View balances", d:"ETH & ERC-20 balances via wagmi/viem."},
      {n:4, t:"Save to profile", d:"Persist wallet to Clerk public metadata."}
    ];
  
    return (
      <section id="how" className="container" style={{ padding:"32px 0" }}>
        <h2 style={{ fontSize:28, marginBottom:12 }}>How it works</h2>
        <div className="grid grid-2">
          {steps.map(s=>(
            <div key={s.n} className="card" style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
              <div style={{
                width:36,height:36,borderRadius:12,display:"grid",placeItems:"center",
                background:"#7c5cff33", border:"1px solid #7c5cff77", fontWeight:800
              }}>{s.n}</div>
              <div>
                <div style={{ fontWeight:800, marginBottom:4 }}>{s.t}</div>
                <div className="muted">{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  