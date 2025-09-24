import { useState } from "react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="nav">
      <nav className="container nav-inner">
        {/* Logo */}
        <div className="logo">
          <div className="logo-icon">Ξ</div>
          <span className="logo-text">ChainDesk</span>
        </div>

        {/* Links */}
        <div className="nav-links">
          <a className="nav-link" href="#features">Features</a>
          <a className="nav-link" href="#how">How it works</a>
          <a className="nav-link" href="#showcase">Preview</a>
          <a className="nav-link" href="#cta">Get started</a>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="btn">Sign in</button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setOpen(v => !v)} aria-label="Menu">
          ☰
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="container">
          <div className="drawer">
            <a href="#features" onClick={() => setOpen(false)}>Features</a>
            <a href="#how" onClick={() => setOpen(false)}>How it works</a>
            <a href="#showcase" onClick={() => setOpen(false)}>Preview</a>
            <a href="#cta" onClick={() => setOpen(false)}>Get started</a>

            <SignedOut>
              <SignInButton mode="modal">
                <button className="btn" style={{ width: "100%", marginTop: 10 }}>Sign in</button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>
      )}
    </div>
  );
}
