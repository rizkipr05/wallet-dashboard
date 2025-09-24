import { SignInButton } from "@clerk/clerk-react";

export default function CTA(){
  return (
    <section id="cta" className="container" style={{ padding:"44px 0 64px" }}>
      <div className="card" style={{ textAlign:"center" }}>
        <h3 style={{ margin:"0 0 6px" }}>Ready to build?</h3>
        <p className="muted" style={{ margin:"0 0 14px" }}>
          Sign in, open the dashboard, connect your wallet. You’re good to go.
        </p>
        <SignInButton mode="modal">
          <button className="btn">Sign in to get started</button>
        </SignInButton>
      </div>
    </section>
  );
}
