export type UserRole = 'Forest Officer' | 'NGO Analyst' | 'Researcher';

export interface AuthUser {
  email: string;
  full_name: string;
  organization: string;
  role: UserRole;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: AuthUser;
}

export interface RegionInfo {
  id: string;
  name: string;
  state: string;
  coordinates: string;
  sample_patches: string[];
}

export interface PredictionRequest {
  region_id: string;
  patch_id: string;
  threshold: number;
}

export interface PredictionGeneratedBy {
  name: string;
  email: string;
  role: string;
  organization: string;
}

export interface PredictionResponse {
  report_id: string;
  generated_by?: PredictionGeneratedBy;
  region: string;
  coordinates: string;
  patch_id: string;
  threshold: number;
  deforested_pixels: number;
  total_pixels: number;
  forest_loss_hectares: number;
  forest_loss_percent: number;
  severity: 'Low' | 'Moderate' | 'Critical' | string;
  model_mode: string;
  before_image_b64: string;
  after_image_b64: string;
  mask_overlay_b64: string;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  stats_loaded: boolean;
}

export interface SavedReport extends PredictionResponse {
  region_id?: string;
  timestamp: string;
  user_role: string;
  date_range?: string;
}

export interface BackendReport {
  id: number;
  report_id: string;
  user_id?: number | null;
  region_id: string;
  region: string;
  coordinates?: string | null;
  patch_id: string;
  threshold: number;
  deforested_pixels: number;
  total_pixels: number;
  forest_loss_hectares: number;
  forest_loss_percent: number;
  severity: string;
  model_mode?: string | null;
  before_image_b64?: string | null;
  after_image_b64?: string | null;
  mask_overlay_b64?: string | null;
  created_at: string;
}

export const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/+$/, '') || 'http://127.0.0.1:8000';

async function parseErrorDetail(res: Response, fallback: string): Promise<string> {
  try {
    const errBody = await res.json();
    if (typeof errBody?.detail === 'string') return errBody.detail;
  } catch {
    // ignore JSON parse errors
  }
  return `${fallback} (${res.status})`;
}

export async function checkHealth(): Promise<HealthResponse> {
  const res = await fetch(`${API_BASE_URL}/health`);
  if (!res.ok) {
    throw new Error(`Backend health check failed (${res.status})`);
  }
  return res.json();
}

export async function fetchRegions(): Promise<RegionInfo[]> {
  const res = await fetch(`${API_BASE_URL}/regions`);
  if (!res.ok) {
    throw new Error(`Failed to fetch regions (${res.status})`);
  }
  return res.json();
}

export async function demoLogin(role: UserRole): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE_URL}/auth/demo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role }),
  });
  if (!res.ok) {
    throw new Error(await parseErrorDetail(res, 'Demo login failed'));
  }
  return res.json();
}

export async function loginUser(
  email: string,
  password: string
): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    throw new Error(await parseErrorDetail(res, 'Login failed'));
  }
  return res.json();
}

export async function signupUser(payload: {
  email: string;
  password: string;
  full_name: string;
  organization: string;
  role: UserRole;
}): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseErrorDetail(res, 'Signup failed'));
  }
  return res.json();
}

export async function fetchCurrentUser(token: string): Promise<AuthUser> {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error(await parseErrorDetail(res, 'Session validation failed'));
  }
  return res.json();
}

export async function runPrediction(
  payload: PredictionRequest,
  token?: string
): Promise<PredictionResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseErrorDetail(res, 'Prediction failed'));
  }
  return res.json();
}

export async function saveReportToBackend(
  payload: PredictionResponse & { region_id: string }
): Promise<BackendReport> {
  const res = await fetch(`${API_BASE_URL}/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseErrorDetail(res, 'Failed to save report'));
  }
  return res.json();
}

export async function fetchReportsFromBackend(): Promise<BackendReport[]> {
  const res = await fetch(`${API_BASE_URL}/reports`);
  if (!res.ok) {
    throw new Error(await parseErrorDetail(res, 'Failed to fetch reports'));
  }
  return res.json();
}

export async function deleteReportFromBackend(reportId: string): Promise<void> {
  const res = await fetch(
    `${API_BASE_URL}/reports/${encodeURIComponent(reportId)}`,
    { method: 'DELETE' }
  );
  if (!res.ok && res.status !== 404) {
    throw new Error(await parseErrorDetail(res, 'Failed to delete report'));
  }
}
