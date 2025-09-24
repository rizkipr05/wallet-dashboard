# 🚀 Wallet Dashboard  

**Wallet Dashboard** adalah aplikasi **Web3 modern** untuk mengelola identitas hybrid: login via **Clerk** (Email/Google) dan connect wallet dengan **MetaMask**. Dibangun dengan **React + Vite**, aplikasi ini hadir dengan desain **modern, responsif, dan mudah diperluas**.  

---

## ✨ Fitur Utama  

- 🔐 **Clerk Authentication** – login via Email, Google, atau GitHub  
- 👛 **MetaMask Integration** – connect wallet langsung dari browser  
- 💰 **Balance Tracker** – lihat saldo ETH & token ERC-20 secara realtime  
- 🗂️ **Simpan Wallet** ke metadata user Clerk  
- 🎨 **UI modern & responsif** – animasi smooth + glassmorphism  
- 🛠️ **Extensible** – siap ditambahkan fitur Web3 lainnya  

---

## 🚀 Tech Stack  

<p align="left">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Clerk-3E3E3E?style=for-the-badge&logo=clerk&logoColor=white" />
  <img src="https://img.shields.io/badge/wagmi-000000?style=for-the-badge&logo=ethereum&logoColor=white" />
  <img src="https://img.shields.io/badge/Ethers.js-2536D1?style=for-the-badge&logo=ethers&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
</p>

### Penjelasan  
- **React + Vite** → frontend cepat & modern  
- **Clerk** → autentikasi user (Email, Google, GitHub, dll)  
- **wagmi + ethers.js** → integrasi Web3 & MetaMask  
- **CSS Custom** → desain clean tanpa Tailwind (tetap responsif)  
- **Netlify / Vercel** → deployment cepat & gratis  

---

## 📦 Instalasi & Menjalankan Project  

### 1. Clone Repository  
```bash
git clone https://github.com/username/crypto-dashboard.git
cd crypto-dashboard
```

### 2. Install Dependencies  
```bash
npm install
```

### 3. Setup Clerk  
1. Daftar di [Clerk](https://clerk.com)  
2. Buat project → ambil **API keys**  
3. Buat file `.env` lalu isi:  

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
```

### 4. Jalankan Development Server  
```bash
npm run dev
```

Aplikasi akan berjalan di:  
👉 `http://localhost:5173`

---

## 🛠️ Fitur Utama  

- **Login dengan Clerk** → Google / Email / GitHub  
- **Connect Wallet** → integrasi MetaMask  
- **Lihat Balance** → ETH & token ERC-20  
- **Simpan Wallet** → metadata user Clerk  
- **UI Modern** → animasi, glassmorphism, responsif  

---

## 📸 Screenshots  

### Landing Page 🏠  
![Landing](./screenshots/1.png)  

---

## 📌 Catatan  

- Clerk menggunakan **development keys** → ganti ke **production keys** sebelum deploy.  
- Bisa dikembangkan untuk fitur tambahan: **NFT gallery, transaksi, multi-wallet support**.  

---

## 📜 License  
MIT © 2025 – Open Source  
