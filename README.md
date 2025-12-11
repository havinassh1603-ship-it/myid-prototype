# MyID+ — Prototype (Hackathon Demo)

This repository contains a simplified working prototype of **MyID+**, a proposed secure digital identity platform for Malaysia.

This prototype demonstrates the **core concept**, workflow, and feasibility of the real MyID+ system using an end-to-end simulation involving the user app and service app.

---

## 🔍 What This Prototype Demonstrates

### ✅ 1. Face Verification (Simulated)
- The “logged-in user face” is stored.
- If a different face is scanned → access denied.
- If the correct face is scanned → authentication successful.
- Purpose: prevent impersonation and misuse.

### ✅ 2. Service-Specific QR Verification
Every service generates a **unique token** in QR form.
The service app scans the QR and:

- rejects wrong service attempts  
- accepts correct service QR on second scan  
- displays **only the required information**  
- simulates privacy-preserving data sharing  

This models how real selective information access would work.

### ✅ 3. IC Emergency Scan
A simple IC scanner that instantly shows:
- name  
- age  
- blood type  
- allergy info  

This demonstrates fast emergency access.

---

## 🔧 How the Prototype Works (Simplified Flow)

1. User selects a service.  
2. The system generates a service token (QR).  
3. Service officer scans the QR.  
4. First attempt rejects (simulated security).  
5. Second attempt succeeds and data appears.  
6. Only the minimal required info is shown.  

This mirrors how the real national system would issue limited, purpose-specific tokens.

---

## 🛠️ Tech Used

- **Node.js + Express** (backend simulation)  
- **HTML / CSS / JS** (frontend)  
- **html5-qrcode** (QR scanning)  
- Local in-memory data models to simulate identity records  

---

## 🚀 Running the Prototype

### 1. Install Node.js
Download from https://nodejs.org

### 2. Run server
npm install
node server.js

### 3. Open apps:
- **User app:** http://localhost:3000/user.html  
- **Service app:** http://localhost:3000/service.html  

To test on phone:
1) Connect phone to same Wi-Fi
2) Run local-ssl-proxy --source 3443 --target 3000 on server
3) In mobile browser:
- **User app:** https://<IPv4_Address>:3443/user.html 
- **Service app:** https://<IPv4_Address>:3443/service.html

---

## ℹ️ About This Prototype

This is **not** the final MyID+ system.

It is a **demo-level simulation** built for the hackathon to show:
- the workflow  
- the security concept  
- service isolation  
- selective data sharing  
- token-based identity transfer  

The real system would include encrypted JWTs, national database integration, biometric liveness detection, PKI signing, and strong HTTPS requirements.

This prototype proves that the MyID+ concept is **feasible, scalable, and secure by design**.

---



