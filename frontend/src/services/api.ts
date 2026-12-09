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

export interface PredictionResponse {
  report_id: string;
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
  timestamp: string;
  user_role: string;
  date_range?: string;
}

export const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/+$/, '') || 'http://127.0.0.1:8000';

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

export async function runPrediction(
  payload: PredictionRequest
): Promise<PredictionResponse> {
  const res = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.detail || `Prediction failed (${res.status})`);
  }
  return res.json();
}
