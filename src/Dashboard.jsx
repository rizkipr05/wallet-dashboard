import { useEffect, useMemo, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { useAccount, useConnect, useDisconnect, useBalance } from "wagmi";
import { injected } from "wagmi/connectors";

export default function Dashboard() {
  const { user, isLoaded } = useUser();

  // wagmi hooks
  const { address, isConnected, status } = useAccount();
  const { disconnect } = useDisconnect();

  // prefer MetaMask
  const injectedMetaMask = injected({ target: "metaMask", shimDisconnect: true });

  // connect handler
  const [connectErr, setConnectErr] = useState(null);
  const { connect, isPending: isConnecting } = useConnect({
    connector: injectedMetaMask,
    onError(err) {
      console.error("Connect error:", err);
      setConnectErr(err);
    },
    onSuccess() {
      setConnectErr(null);
    },
  });

  // debug: cek ethereum
  useEffect(() => {
    const eth = window.ethereum;
    console.log("has ethereum?", !!eth, "isMetaMask?", eth?.isMetaMask);
  }, []);

  // baca wallet tersimpan dari metadata (publicMetadata > unsafeMetadata)
  const savedWallet = useMemo(() => {
    if (!isLoaded) return undefined;
    const pm = user?.publicMetadata?.wallet;
    const um = user?.unsafeMetadata?.wallet;
    return typeof pm === "string" ? pm : (typeof um === "string" ? um : undefined);
  }, [isLoaded, user]);

  // saldo ETH
  const { data: ethBalance, isLoading: loadingEth } = useBalance({
    address,
    token: undefined,
    query: { enabled: Boolean(address) },
  });

  // saldo ERC-20
  const [tokenAddress, setTokenAddress] = useState("");
  const { data: tokenBalance, isLoading: loadingToken } = useBalance({
    address,
    token: tokenAddress && tokenAddress.length === 42 ? tokenAddress : undefined,
    query: { enabled: Boolean(address) && tokenAddress.length === 42 },
  });

  // === SIMPAN WALLET KE CLERK via BACKEND (publicMetadata) ===
  async function saveWalletToClerk() {
    if (!user || !address) return;

    try {
      const res = await fetch("/api/save-wallet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, wallet: address }),
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || `HTTP ${res.status}`);
      }

      // refresh user agar publicMetadata terbaru terbaca di UI
      await user.reload();
      alert("✅ Wallet disimpan ke Clerk (publicMetadata.wallet).");
    } catch (e) {
      console.error("Gagal simpan wallet ke backend:", e);
      alert("❌ Gagal menyimpan wallet ke Clerk (lihat console untuk detail).");
    }
  }

  const reconnecting = status === "reconnecting";
  const showReconnect = !!savedWallet && !isConnected;

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 16,
        padding: 24,
        background: "linear-gradient(135deg, #f9fafb, #f3f4f6)",
      }}
    >
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: "#111827" }}>
        Wallet Dashboard
      </h2>

      {!isConnected ? (
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => connect()}
            disabled={isConnecting}
            style={{
              padding: "12px 20px",
              borderRadius: 12,
              border: "none",
              background: "#16a34a",
              color: "white",
              cursor: "pointer",
              fontWeight: 600,
              opacity: isConnecting ? 0.7 : 1,
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            {isConnecting ? "Connecting..." : "Connect MetaMask"}
          </button>

          {showReconnect && (
            <button
              onClick={() => connect()}
              style={{
                padding: "12px 20px",
                borderRadius: 12,
                border: "1px solid #d1d5db",
                background: "white",
                cursor: "pointer",
                fontWeight: 500,
              }}
              title={`Saved: ${savedWallet}`}
            >
              Reconnect saved wallet
            </button>
          )}

          {reconnecting && <span style={{ color: "#666" }}>Reconnecting...</span>}

          {connectErr && (
            <div style={{ width: "100%", marginTop: 8, color: "#b91c1c" }}>
              {connectErr?.message || String(connectErr)}
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                Tips: pastikan MetaMask terpasang & unlock. Jika pakai Brave, matikan Shields untuk localhost.
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: 16 }}>
            <div>Connected address:</div>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 16,
                fontWeight: 700,
                color: "#111827",
              }}
            >
              {address}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {/* ETH */}
            <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                padding: 16,
                background: "white",
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 8 }}>ETH Balance</div>
              {loadingEth ? (
                <div>Loading...</div>
              ) : (
                <div style={{ fontSize: 18, fontWeight: 700, color: "#16a34a" }}>
                  {ethBalance?.formatted} {ethBalance?.symbol}
                </div>
              )}
            </div>

            {/* ERC-20 */}
            <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                padding: 16,
                background: "white",
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 8 }}>ERC-20 Balance</div>
              <input
                value={tokenAddress}
                onChange={(e) => setTokenAddress(e.target.value.trim())}
                placeholder="0x... (ERC-20 contract)"
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "1px solid #d1d5db",
                  marginBottom: 8,
                  fontFamily: "monospace",
                }}
              />
              {tokenAddress && tokenAddress.length !== 42 && (
                <div style={{ color: "#b91c1c", fontSize: 12 }}>
                  Alamat token tidak valid (harus 42 karakter).
                </div>
              )}
              {loadingToken ? (
                <div>Loading...</div>
              ) : tokenBalance ? (
                <div style={{ fontSize: 16, fontWeight: 600, color: "#2563eb" }}>
                  {tokenBalance.formatted} {tokenBalance.symbol}
                </div>
              ) : (
                <div style={{ color: "#6b7280" }}>Masukkan contract address untuk cek saldo token.</div>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button
              onClick={saveWalletToClerk}
              style={{
                padding: "12px 20px",
                borderRadius: 12,
                border: "none",
                background: "#2563eb",
                color: "white",
                cursor: "pointer",
                fontWeight: 600,
              }}
              title="Simpan ke metadata Clerk (via backend)"
            >
              Save wallet to Clerk
            </button>
            <button
              onClick={() => disconnect()}
              style={{
                padding: "12px 20px",
                borderRadius: 12,
                border: "1px solid #d1d5db",
                background: "white",
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              Disconnect
            </button>
          </div>

          {savedWallet && (
            <p style={{ marginTop: 12, color: "#6b7280" }}>
              Saved wallet in Clerk:{" "}
              <span style={{ fontFamily: "monospace" }}>{savedWallet}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
