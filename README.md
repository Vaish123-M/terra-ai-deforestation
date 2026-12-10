# terra-ai-deforestation
Mega Project — **TERRA / AI** Bi-Temporal Satellite Deforestation Detection Platform

---

## Live Deployments
- **Frontend (Vercel):** https://frontend-sigma-amber-48.vercel.app
- **Backend API (Render):** https://terra-ai-backend-u60w.onrender.com
- **API Documentation (Swagger UI):** https://terra-ai-backend-u60w.onrender.com/docs
- **Health Check:** https://terra-ai-backend-u60w.onrender.com/health

> **Note:** The Render free-tier backend sleeps after inactivity; the first request after idle may take ~20–30 seconds for cold start while TensorFlow loads the U-Net model.

---

## Role 5 (Member 5): Frontend–Backend Integration & Deployment

### 1. Frontend–Backend API Integration (`frontend/src/`)
- **`frontend/src/services/api.ts`**:
  - Connected `checkHealth()` (`GET /health`) and `fetchRegions()` (`GET /regions`).
  - Wired authentication helpers: `demoLogin()` (`POST /auth/demo`), `loginUser()` (`POST /auth/login`), `signupUser()` (`POST /auth/signup`), and `fetchCurrentUser()` (`GET /auth/me`).
  - Wired `runPrediction()` (`POST /predict`) with `Authorization: Bearer <token>` JWT headers.
  - Wired SQLite report persistence: `saveReportToBackend()` (`POST /reports`), `fetchReportsFromBackend()` (`GET /reports`), and `deleteReportFromBackend()` (`DELETE /reports/{report_id}`).
- **`frontend/src/components/LoginPage.tsx`**:
  - Aligned roles to backend (`Forest Officer`, `NGO Analyst`, `Researcher`), added Sign In / Sign Up tabs, and connected 1-Click Demo Login and credential login to live JWT issuance.
- **`frontend/src/App.tsx` & `frontend/src/components/Dashboard.tsx`**:
  - Validated stored `access_token` sessions, wired direct dashboard navigation to `/auth/demo`, persisted inference reports to the backend SQLite database, synced History with `GET /reports`, and wired report deletion to `DELETE /reports/{report_id}`.

### 2. Backend Fixes, CORS & Containerization (`backend/` & `render.yaml`)
- **CORS (`backend/app/main.py`):** Configured `CORSMiddleware` with `allow_origin_regex=".*"` and `allow_credentials=True` for Vercel production/preview URLs and local development.
- **Reports API (`backend/app/main.py`):** Fixed `POST /reports` (`save_report`) to exclude `generated_by` from `AnalysisReport(**payload.model_dump(exclude={"generated_by"}))` and added `DELETE /reports/{report_id}`.
- **Sample Patches (`backend/artifacts/samples/`):** Added valid `(256, 256, 8)` float32 Sentinel-2 patches for all 6 regions (`joda_sample_02`, `assam_sample_01`, `manipur_sample_01`, `meghalaya_sample_01`, `mizoram_sample_01`, `nagaland_sample_01`).
- **Docker & Render (`backend/Dockerfile`, `backend/.dockerignore`, `backend/requirements.txt`, `render.yaml`):**
  - Pinned `tensorflow-cpu>=2.16.1` on Linux for Keras 3 (`.keras`) model compatibility.
  - Optimized memory for Render's 512 MB free tier (`--workers 1`, `MALLOC_ARENA_MAX=2`, single-thread TF env vars) and set `chown -R user:user /app` for SQLite write access.
  - Added `render.yaml` Blueprint for Render Docker deployment.

### 3. Environment Variables
- **Frontend (Vercel):**
  - `VITE_API_URL=https://terra-ai-backend-u60w.onrender.com`
- **Backend (Render):**
  - `JWT_SECRET_KEY` (auto-generated via `render.yaml`)

### 4. End-to-End Verification
Verified live against `https://terra-ai-backend-u60w.onrender.com` with `Origin: https://frontend-sigma-amber-48.vercel.app`:
- `GET /health` (`200 OK`, `model_loaded: true`, `stats_loaded: true`, CORS header verified)
- `OPTIONS /predict` (`200 OK` CORS preflight)
- `GET /regions` (`200 OK`, 6 regions)
- `POST /auth/demo` & `GET /auth/me` (`200 OK`, JWT issued & verified)
- `POST /predict` (`200 OK` across regions)
- `POST /reports`, `GET /reports`, `DELETE /reports/{report_id}` (`200 OK`, SQLite CRUD verified)
