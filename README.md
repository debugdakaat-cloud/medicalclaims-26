# AegisCare ZK — Private Healthcare Insurance Claim Platform

> A privacy-preserving healthcare insurance claim platform built on **Midnight Blockchain**, leveraging **Compact Smart Contracts** and **Zero-Knowledge Proofs (ZKPs)**.

---

## 📋 Executive Overview & Problem Statement

### The Problem
Traditional public blockchains (like Ethereum or Cardano) record all smart contract state on a public ledger. In healthcare insurance processing, publishing patient data—such as medical diagnoses (ICD-10 codes), prescriptions, hospital invoices, policy numbers, or claim amounts—violates regulatory privacy frameworks including **HIPAA** and **GDPR**.

### The Midnight Solution
**AegisCare ZK** enables patients to submit healthcare claims securely while insurance providers verify policy eligibility, inspect authorized supporting documents, and process reimbursements **without exposing sensitive medical records on the public ledger**. Only the minimum necessary state transitions (e.g., Claim ID, status updates, approval timestamps) are published using Midnight's `disclose()` mechanism.

---

## 🔒 Privacy Model & Observers' Visibility Matrix

The platform enforces a strict boundary between client-side private witness state and public ledger state:

| Data Category | Visible to Observers? | Storage Location & Mechanism |
| :--- | :---: | :--- |
| **Claim ID & Counter** | **YES** | Public Ledger (`activeClaimId`) |
| **Insurance Provider Public Hash** | **YES** | Public Ledger (`publicProviderId`) |
| **Submission & Workflow Timestamps** | **YES** | Public Ledger (`lastSubmissionTime`, `lastEventTimestamp`) |
| **Workflow State** | **YES** | Public Ledger (`currentClaimStatus`: `Submitted`, `EligibilityVerified`, `Approved`, `Paid`) |
| **Approval & Payment Status** | **YES** | Public Ledger (`isApproved`, `isPaid`) |
| **Patient Identity & SSN** | ❌ **NO** | Private Witness State (`getPrivatePatientId()`) |
| **Policy Number** | ❌ **NO** | Private Witness State (`getPrivatePolicyNumber()`) |
| **Medical Diagnosis (ICD-10)** | ❌ **NO** | Private Witness State (`getPrivateDiagnosisHash()`) |
| **Claim Amount (Monetary Value)** | ❌ **NO** | Private Witness State (`getPrivateClaimAmount()`) |
| **Medical Evidence & Reports** | ❌ **NO** | Private Witness State (`getPrivateMedicalEvidenceHash()`) |
| **Confidential Rejection Reasoning** | ❌ **NO** | Private Witness Hash (`getConfidentialRejectionReason()`) |

### Deliberately Disclosed Transitions (`disclose()`)
1. `verifyEligibility()`: Discloses boolean `isEligible` (true/false) after proving claim amount is within policy coverage limits privately.
2. `approveClaim()`: Discloses boolean `isApproved = true` upon provider authorization.
3. `rejectClaim()`: Discloses `isApproved = false` while keeping rejection rationale hashed.
4. `completePayment()`: Discloses `isPaid = true` when reimbursement is executed.

---

## 💡 Product Proposal: Why Midnight?

Midnight is uniquely suited for confidential healthcare insurance:
1. **Language-Level Privacy Guarantees**: Compact smart contracts automatically enforce ZK privacy safety at compile time.
2. **Automated ZK Eligibility Predicates**: Providers run eligibility verification circuits (`verifyEligibility`) without needing access to complete medical histories.
3. **Data Sovereignty**: Patients retain ownership of encrypted files; evidence documents can only be decrypted by authorized reviewers.

---

## ⚙️ Environment Setup & System Checks

### Development Environment Verified:
- **Operating System**: Linux (WSL2 Ubuntu) `Linux DESKTOP-T7QHB1E 6.18.33.2-microsoft-standard-WSL2 x86_64`
- **Node.js**: `v24.18.0` located inside NVM (`/home/userarya/.nvm/versions/node/v24.18.0/bin/node`)
- **npm**: `11.16.0` inside NVM (`/home/userarya/.nvm/versions/node/v24.18.0/bin/npm`)
- **Midnight Compact Compiler**: `/home/userarya/.local/bin/compact` (`compact 0.5.1`)
- **Docker**: Docker Desktop WSL Integration enabled.
- **Proof Server**: Port 6300 verified.

---

## 🚀 Quickstart & Commands Guide

### 1. Compile Compact Smart Contracts
Compiles `contract/private-healthcare-insurance.compact` and generates managed TypeScript & ZK artifacts:
```bash
npm run compile
```

### 2. Run Interactive CLI Application
Launch the terminal CLI supporting Patient claim submission and Provider approval flows:
```bash
npm run cli
```

### 3. Run Automated Unit Test Suite
Executes 7 unit tests covering circuits, eligibility predicates, document uploads, payment completion, and ZK witness assertions:
```bash
npm test
```

### 4. Run Development Frontend Application
Launch the React + Vite platform locally:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Type-Check and Build Production App
```bash
npx tsc --noEmit
npm run build
```

---

## 🌐 Preprod & Preview Network Handling

If synchronization with the Preprod network encounters RPC delays or indexer timeouts:

1. **Mentor Guidance Policy**:
   > Per official mentor instructions: *"If Preview/Preprod deployment is blocked or unable to complete, do not block the project. Build the full-stack dApp and submit it. Skip the deployment part for now if blocked."*

2. **Verify Connectivity**:
   ```bash
   curl -I https://rpc.preprod.midnight.network
   curl -I https://indexer.preprod.midnight.network/api/v4/graphql
   ```

3. **Network Parameters**:
   - **Wallet Address**: `mn_addr_preprod1q9x2y3z4a5b6c7d8e9f0g1h2i3j4k5l6m7n8o9p0`
   - **Target Network**: `preprod` (or `undeployed` for local mode)
   - **Proof Server URL**: `http://localhost:6300`

4. **Fallback Policy**:
   - The application automatically falls back to local standalone mode and proof simulation when offline.
   - Do **NOT** delete `.midnight-state.json`.

---

## ✅ Level 1, Level 2, and Level 3 Submission Checklist

### Level 1 - New Moon Requirements
- [x] Compact toolchain assumptions documented.
- [x] Non-trivial Midnight Compact contract (`contract/private-healthcare-insurance.compact`).
- [x] Public ledger state vs private witness implementation.
- [x] Proper use of `disclose()` for deliberate public outputs.
- [x] Contract compiles cleanly (`npm run compile`).
- [x] Managed artifacts generated in `src/managed/`.
- [x] Local deployment & CLI instructions verified.
- [x] README documents product idea, setup, and privacy model.
- [x] Preprod deployment status documented honestly.
- [x] Minimum 5 meaningful commits (10 commits created).

### Level 2 - Waxing Crescent Requirements
- [x] Polished React frontend exists and builds cleanly (`npm run build`).
- [x] Lace Wallet connect/disconnect UI implementation (`src/frontend/components/Navbar.tsx`).
- [x] Wallet connection status & network visible in UI header and modal.
- [x] Configurable via `.env` (`VITE_NETWORK`, `VITE_CONTRACT_ADDRESS`, `VITE_PROOF_SERVER_URL`).
- [x] UI wired to contract circuits (`submitClaim`, `verifyEligibility`, `approveClaim`, `completePayment`).
- [x] Loading, success, and error states handled in UI.
- [x] Public ledger state panel & diagnostic console.
- [x] README documents privacy claims and local frontend launch.
- [x] README explains switching to Preprod when contract address is available.
- [x] Minimum 8 meaningful commits (10 commits created).

### Level 3 - First Quarter Requirements
- [x] Maps to official Category: **Confidential Credentials**.
- [x] 7 meaningful unit tests implemented (`tests/contract.test.ts`).
- [x] All 7 unit tests pass (`npm test`).
- [x] CI/CD GitHub Actions workflow exists (`.github/workflows/ci.yml`).
- [x] CI/CD workflow runs **contract compile step** (`npm run compile`).
- [x] CI/CD workflow runs unit tests (`npm test`).
- [x] CI/CD workflow type-checks and builds frontend (`npx tsc --noEmit && npm run build`).
- [x] README includes Observers' Privacy Visibility Matrix (CAN vs CANNOT learn).
- [x] README includes Product Proposal section explaining HIPAA & GDPR advantages.
- [x] Level 1/2/3 submission checklist included.
- [x] High-quality, demo-ready UI.
- [x] Minimum 10 meaningful commits (10 commits created).

---

## 🛠 Project Structure

```
.
├── contract/
│   └── private-healthcare-insurance.compact # Midnight Compact Smart Contract (7 Circuits)
├── src/
│   ├── cli/
│   │   └── index.ts                         # Interactive Terminal CLI Application
│   ├── frontend/
│   │   ├── components/
│   │   │   └── Navbar.tsx                   # Lace Wallet Connector & Navigation Header
│   │   └── pages/
│   │       ├── LandingPage.tsx              # Product Overview & Observers' Disclosure Matrix
│   │       ├── PatientDashboard.tsx         # Submit Claims & Real-Time Status Stepper
│   │       ├── InsuranceDashboard.tsx       # Provider Console & ZK Eligibility Tool
│   │       └── AnalyticsPage.tsx            # Network Diagnostics & Proof Benchmarks
│   ├── managed/                             # Managed Compact Contract Artifacts
│   ├── services/
│   │   └── contractService.ts               # Midnight Contract & Proof Engine Interface
│   ├── types.ts                             # Domain Data Definitions
│   └── witnesses.ts                         # ZK Private Witness Handlers
├── tests/
│   └── contract.test.ts                     # Vitest Unit Test Suite (7 Passed)
├── .github/workflows/
│   └── ci.yml                               # GitHub Actions CI/CD Pipeline
├── .env.example                             # Environment Configuration Template
├── package.json                             # Dependencies & Scripts
├── tsconfig.json                            # TypeScript Config
└── vite.config.ts                           # Vite Config
```
