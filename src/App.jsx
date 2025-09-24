import "./styles.css";
import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { WagmiProvider } from "wagmi";
import { wagmiConfig } from "./wagmiConfig.js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Dashboard from "./Dashboard.jsx";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Logos from "./components/Logos.jsx";
import Features from "./components/Features.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Showcase from "./components/showcase.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";

const queryClient = new QueryClient();

export default function App(){
  return (
    <div>
      <SignedOut>
        <Navbar />
        <Hero />
        <Logos />
        <Features />
        <HowItWorks />
        <Showcase />
        <CTA />
        <Footer />
      </SignedOut>

      <SignedIn>
        <WagmiProvider config={wagmiConfig}>
          <QueryClientProvider client={queryClient}>
            <Navbar />
            <div className="container" style={{ padding:"18px 0 40px" }}>
              <Dashboard />
            </div>
          </QueryClientProvider>
        </WagmiProvider>
      </SignedIn>
    </div>
  );
}
