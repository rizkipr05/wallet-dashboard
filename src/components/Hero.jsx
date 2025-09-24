import { SignInButton } from "@clerk/clerk-react";

export default function Hero() {
  return (
    <header className="hero">
      <div className="blob purple" />
      <div className="blob green" />

      <div className="container">
        <div className="badge">🚀 Web3 + Clerk • Vite + wagmi</div>
        <h1>
          The modern <span className="gradient-text">Crypto Dashboard</span><br/>
          with email/Google login & MetaMask connect
        </h1>
        <p className="muted">
          Hybrid identity out of the box. Sign in with Clerk, connect your wallet with wagmi,
          view ETH & ERC-20 balances, then save the wallet to your profile metadata.
        </p>

        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
          <SignInButton mode="modal">
            <button className="btn">Start for free</button>
          </SignInButton>
          <a href="#features" className="btn btn-outline" style={{ textDecoration:"none" }}>
            Explore features
          </a>
        </div>
      </div>
    </header>
  );
}
