import React, { useState, useEffect } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Download,
  FileText,
  History,
  Layers,
  LogOut,
  MapPin,
  Play,
  RefreshCw,
  Trash2,
  Upload,
  Eye,
  ArrowLeft,
} from 'lucide-react';
import {
  checkHealth,
  fetchRegions,
  runPrediction,
  saveReportToBackend,
  fetchReportsFromBackend,
  deleteReportFromBackend,
  RegionInfo,
  PredictionResponse,
  HealthResponse,
  SavedReport,
  BackendReport,
} from '../services/api';
import { downloadCSVReport, downloadPDFReport } from '../utils/reportExport';
import { UserSession } from './LoginPage';

interface DashboardProps {
  user: UserSession;
  onLogout: () => void;
  onBackToLanding: () => void;
  initialTab?: 'analyze' | 'history';
}

const STORAGE_KEY = 'terra_saved_reports_v1';

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  onLogout,
  onBackToLanding,
  initialTab = 'analyze',
}) => {
  const [activeTab, setActiveTab] = useState<'analyze' | 'history'>(initialTab);
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);

  const [regions, setRegions] = useState<RegionInfo[]>([]);
  const [selectedRegionId, setSelectedRegionId] = useState<string>('joda_odisha');
  const [selectedPatchId, setSelectedPatchId] = useState<string>('joda_sample_01');
  const [dateRange, setDateRange] = useState<string>('2023-01 to 2024-12');
  const [threshold, setThreshold] = useState<number>(0.5);

  const [customBeforePreview, setCustomBeforePreview] = useState<string | null>(null);
  const [customAfterPreview, setCustomAfterPreview] = useState<string | null>(null);

  const [isRunning, setIsRunning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResponse | null>(null);

  const [savedReports, setSavedReports] = useState<SavedReport[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  const mapBackendReport = (r: BackendReport): SavedReport => ({
    report_id: r.report_id,
    region_id: r.region_id,
    region: r.region,
    coordinates: r.coordinates || '',
    patch_id: r.patch_id,
    threshold: r.threshold,
    deforested_pixels: r.deforested_pixels,
    total_pixels: r.total_pixels,
    forest_loss_hectares: r.forest_loss_hectares,
    forest_loss_percent: r.forest_loss_percent,
    severity: r.severity,
    model_mode: r.model_mode || 'unet_live',
    before_image_b64: r.before_image_b64 || '',
    after_image_b64: r.after_image_b64 || '',
    mask_overlay_b64: r.mask_overlay_b64 || '',
    timestamp: r.created_at,
    user_role: user.role,
  });

  const loadInitialData = async () => {
    setHealthError(null);
    try {
      const [h, r, backendReports] = await Promise.all([
        checkHealth(),
        fetchRegions(),
        fetchReportsFromBackend().catch(() => [] as BackendReport[]),
      ]);
      setHealth(h);
      setRegions(r);
      if (r.length > 0) {
        setSelectedRegionId(r[0].id);
        setSelectedPatchId(r[0].sample_patches[0] || '');
      }
      if (backendReports.length > 0) {
        const mapped = backendReports.map(mapBackendReport);
        setSavedReports(mapped);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped));
      }
    } catch (err: any) {
      setHealthError(err?.message || 'Unable to connect to FastAPI backend');
    }
  };

  const currentRegion = regions.find((r) => r.id === selectedRegionId);

  const handleRegionChange = (regionId: string) => {
    setSelectedRegionId(regionId);
    const reg = regions.find((r) => r.id === regionId);
    if (reg && reg.sample_patches.length > 0) {
      setSelectedPatchId(reg.sample_patches[0]);
    } else {
      setSelectedPatchId('');
    }
  };

  const handleFilePreview = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setter(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRunAnalysis = async () => {
    if (!selectedRegionId || !selectedPatchId) {
      setErrorMsg('Please select a valid region and satellite patch.');
      return;
    }
    setIsRunning(true);
    setErrorMsg(null);
    try {
      const res = await runPrediction(
        {
          region_id: selectedRegionId,
          patch_id: selectedPatchId,
          threshold,
        },
        user.access_token
      );
      setResult(res);

      // Persist report to backend database
      saveReportToBackend({
        ...res,
        region_id: selectedRegionId,
      }).catch((saveErr) => {
        console.warn('Could not persist report to backend DB:', saveErr);
      });

      const newReport: SavedReport = {
        ...res,
        region_id: selectedRegionId,
        timestamp: new Date().toISOString(),
        user_role: user.role,
        date_range: dateRange,
      };
      const updated = [newReport, ...savedReports].slice(0, 30);
      setSavedReports(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err: any) {
      setErrorMsg(err?.message || 'Analysis failed. Check backend connection.');
    } finally {
      setIsRunning(false);
    }
  };

  const handleDeleteReport = async (reportId: string) => {
    const updated = savedReports.filter((r) => r.report_id !== reportId);
    setSavedReports(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    deleteReportFromBackend(reportId).catch((err) => {
      console.warn('Could not delete report from backend DB:', err);
    });
  };

  const getSeverityBadge = (severity: string) => {
    if (severity === 'Critical') {
      return 'bg-red-500/15 text-red-400 border-red-500/40';
    }
    if (severity === 'Moderate') {
      return 'bg-amber-500/15 text-amber-300 border-amber-500/40';
    }
    return 'bg-[#B6F36B]/15 text-[#B6F36B] border-[#B6F36B]/40';
  };

  return (
    <div className="min-h-screen bg-[#080F0B] text-[#F4F4EA] font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#080F0B]/90 backdrop-blur-md border-b border-[#2B382E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToLanding}
              className="flex items-center gap-2 text-xs font-mono text-[#A0ABA0] hover:text-[#B6F36B] transition-colors"
              title="Back to Landing Page"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Overview</span>
            </button>
            <div className="h-4 w-[1px] bg-[#2B382E]" />
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded border border-[#B6F36B]/60 bg-[#183B28]/50 flex items-center justify-center text-[11px] font-mono font-bold text-[#B6F36B]">
                T
              </span>
              <span className="font-serif tracking-widest text-base text-[#F4F4EA]">
                TERRA / AI
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Backend Status */}
            <div
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-[11px] font-mono ${
                health
                  ? 'bg-[#183B28]/40 border-[#B6F36B]/30 text-[#B6F36B]'
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  health ? 'bg-[#B6F36B] animate-pulse' : 'bg-red-400'
                }`}
              />
              <span>
                {health
                  ? `API Online (${health.model_loaded ? 'U-Net Ready' : 'Demo Mode'})`
                  : 'API Offline'}
              </span>
            </div>

            <div className="px-2.5 py-1 rounded-sm bg-[#0F1B14] border border-[#2B382E] text-xs font-mono text-[#A0ABA0]">
              {user.role}
            </div>

            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#A0ABA0] hover:text-[#F4F4EA] border border-[#2B382E] hover:border-[#B6F36B]/40 rounded-sm transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Connection Warning */}
        {healthError && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-red-300">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>
                {healthError}. Make sure the FastAPI backend is running.
              </span>
            </div>
            <button
              onClick={loadInitialData}
              className="px-3 py-1.5 text-xs font-mono bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-sm flex items-center gap-1.5 shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#2B382E] mb-8">
          <button
            onClick={() => setActiveTab('analyze')}
            className={`px-4 py-2.5 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'analyze'
                ? 'border-[#B6F36B] text-[#B6F36B]'
                : 'border-transparent text-[#A0ABA0] hover:text-[#F4F4EA]'
            }`}
          >
            <Layers className="w-4 h-4" />
            Analysis Dashboard
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2.5 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'history'
                ? 'border-[#B6F36B] text-[#B6F36B]'
                : 'border-transparent text-[#A0ABA0] hover:text-[#F4F4EA]'
            }`}
          >
            <History className="w-4 h-4" />
            Saved Reports / History
            <span className="px-1.5 py-0.5 text-[10px] font-mono bg-[#183B28] text-[#B6F36B] rounded-sm">
              {savedReports.length}
            </span>
          </button>
        </div>

        {activeTab === 'analyze' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Controls Panel */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-6 space-y-5">
                <div>
                  <h2 className="text-lg font-serif font-medium text-[#F4F4EA]">
                    Run U-Net Analysis
                  </h2>
                  <p className="text-xs text-[#A0ABA0] mt-1">
                    Select a study region & Sentinel-2 patch to detect forest loss.
                  </p>
                </div>

                {/* Region Selector */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A0ABA0] mb-1.5">
                    Study Region
                  </label>
                  <select
                    value={selectedRegionId}
                    onChange={(e) => handleRegionChange(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#080F0B] border border-[#2B382E] focus:border-[#B6F36B] rounded-sm text-sm text-[#F4F4EA] outline-none"
                  >
                    {regions.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({r.state})
                      </option>
                    ))}
                  </select>
                  {currentRegion && (
                    <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-mono text-[#6B7A6E]">
                      <MapPin className="w-3 h-3 text-[#B6F36B]" />
                      {currentRegion.coordinates}
                    </div>
                  )}
                </div>

                {/* Patch Selector */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A0ABA0] mb-1.5">
                    Satellite Patch
                  </label>
                  <select
                    value={selectedPatchId}
                    onChange={(e) => setSelectedPatchId(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#080F0B] border border-[#2B382E] focus:border-[#B6F36B] rounded-sm text-sm text-[#F4F4EA] outline-none"
                  >
                    {(currentRegion?.sample_patches || []).map((patch) => (
                      <option key={patch} value={patch}>
                        {patch}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date Range */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A0ABA0] mb-1.5">
                    Bi-Temporal Window
                  </label>
                  <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#080F0B] border border-[#2B382E] focus:border-[#B6F36B] rounded-sm text-sm text-[#F4F4EA] outline-none"
                  >
                    <option value="2023-01 to 2024-12">2023-01 to 2024-12</option>
                    <option value="2022-06 to 2024-06">2022-06 to 2024-06</option>
                    <option value="2021-01 to 2023-12">2021-01 to 2023-12</option>
                  </select>
                </div>

                {/* Threshold Slider */}
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-[#A0ABA0] uppercase tracking-wider">
                      Mask Threshold
                    </span>
                    <span className="text-[#B6F36B]">{threshold.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.95"
                    step="0.05"
                    value={threshold}
                    onChange={(e) => setThreshold(parseFloat(e.target.value))}
                    className="w-full accent-[#B6F36B]"
                  />
                </div>

                {/* Optional Before / After Upload */}
                <div className="pt-2 border-t border-[#2B382E]">
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#A0ABA0] mb-2">
                    Optional: Upload Before & After (Preview)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="cursor-pointer px-3 py-2 bg-[#080F0B] border border-dashed border-[#2B382E] hover:border-[#B6F36B]/60 rounded-sm text-xs text-[#A0ABA0] flex items-center justify-center gap-1.5 transition-colors">
                      <Upload className="w-3.5 h-3.5 text-[#B6F36B]" />
                      <span>Before (T1)</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFilePreview(e, setCustomBeforePreview)}
                      />
                    </label>
                    <label className="cursor-pointer px-3 py-2 bg-[#080F0B] border border-dashed border-[#2B382E] hover:border-[#B6F36B]/60 rounded-sm text-xs text-[#A0ABA0] flex items-center justify-center gap-1.5 transition-colors">
                      <Upload className="w-3.5 h-3.5 text-[#B6F36B]" />
                      <span>After (T2)</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFilePreview(e, setCustomAfterPreview)}
                      />
                    </label>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-sm text-xs text-red-300">
                    {errorMsg}
                  </div>
                )}

                <button
                  onClick={handleRunAnalysis}
                  disabled={isRunning || !selectedPatchId}
                  className="w-full py-3 px-4 bg-[#B6F36B] hover:bg-[#D1FF99] disabled:opacity-50 text-[#080F0B] font-semibold text-sm rounded-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(182,243,107,0.2)]"
                >
                  {isRunning ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Running U-Net Inference...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Run Analysis</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Results Panel */}
            <div className="lg:col-span-8">
              {!result ? (
                <div className="h-full min-h-[420px] bg-[#0F1B14]/60 border border-[#2B382E] border-dashed rounded-sm flex flex-col items-center justify-center p-8 text-center">
                  <Activity className="w-10 h-10 text-[#B6F36B]/50 mb-4" />
                  <h3 className="text-lg font-serif text-[#F4F4EA]">
                    Ready for Bi-Temporal Inference
                  </h3>
                  <p className="text-sm text-[#A0ABA0] max-w-md mt-2">
                    Select a study region and satellite patch on the left, then click{' '}
                    <span className="text-[#B6F36B] font-mono">Run Analysis</span> to
                    generate the U-Net deforestation mask, hectare loss, and downloadable
                    reports.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Result Header & Export Buttons */}
                  <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono text-[#B6F36B]">
                          {result.report_id}
                        </span>
                        <span
                          className={`px-2 py-0.5 text-[11px] font-mono border rounded-sm ${getSeverityBadge(
                            result.severity
                          )}`}
                        >
                          {result.severity} Severity
                        </span>
                      </div>
                      <h3 className="text-lg font-serif text-[#F4F4EA] mt-1">
                        {result.region}
                      </h3>
                      <p className="text-xs font-mono text-[#6B7A6E]">
                        Patch: {result.patch_id} • {result.coordinates} • Mode:{' '}
                        {result.model_mode}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => downloadCSVReport(result)}
                        className="px-3.5 py-2 bg-[#183B28] hover:bg-[#214F36] border border-[#B6F36B]/40 text-[#F4F4EA] text-xs font-mono rounded-sm flex items-center gap-1.5 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5 text-[#B6F36B]" />
                        CSV
                      </button>
                      <button
                        onClick={() => downloadPDFReport(result)}
                        className="px-3.5 py-2 bg-[#B6F36B] hover:bg-[#D1FF99] text-[#080F0B] text-xs font-mono font-semibold rounded-sm flex items-center gap-1.5 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        PDF Report
                      </button>
                    </div>
                  </div>

                  {/* KPI Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-4">
                      <div className="text-[11px] font-mono uppercase text-[#A0ABA0]">
                        Forest Loss
                      </div>
                      <div className="text-2xl font-serif font-semibold text-[#F4F4EA] mt-1">
                        {result.forest_loss_hectares.toFixed(2)}{' '}
                        <span className="text-xs font-mono text-[#B6F36B]">ha</span>
                      </div>
                    </div>
                    <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-4">
                      <div className="text-[11px] font-mono uppercase text-[#A0ABA0]">
                        Loss Percent
                      </div>
                      <div className="text-2xl font-serif font-semibold text-[#F4F4EA] mt-1">
                        {result.forest_loss_percent.toFixed(2)}%
                      </div>
                    </div>
                    <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-4">
                      <div className="text-[11px] font-mono uppercase text-[#A0ABA0]">
                        Deforested Pixels
                      </div>
                      <div className="text-2xl font-serif font-semibold text-[#F4F4EA] mt-1">
                        {result.deforested_pixels.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-4">
                      <div className="text-[11px] font-mono uppercase text-[#A0ABA0]">
                        Threshold
                      </div>
                      <div className="text-2xl font-serif font-semibold text-[#B6F36B] mt-1">
                        {result.threshold.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* 3-Panel Satellite & U-Net Mask Visualization */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-3">
                      <img
                        src={
                          customBeforePreview ||
                          `data:image/png;base64,${result.before_image_b64}`
                        }
                        alt="Before T1"
                        className="w-full aspect-square object-cover rounded-sm border border-[#2B382E]"
                      />
                      <div className="mt-2.5 flex items-center justify-between text-xs font-mono">
                        <span className="text-[#F4F4EA]">Before (T1)</span>
                        <span className="text-[#6B7A6E]">Sentinel-2 RGB</span>
                      </div>
                    </div>

                    <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-3">
                      <img
                        src={
                          customAfterPreview ||
                          `data:image/png;base64,${result.after_image_b64}`
                        }
                        alt="After T2"
                        className="w-full aspect-square object-cover rounded-sm border border-[#2B382E]"
                      />
                      <div className="mt-2.5 flex items-center justify-between text-xs font-mono">
                        <span className="text-[#F4F4EA]">After (T2)</span>
                        <span className="text-[#6B7A6E]">Sentinel-2 RGB</span>
                      </div>
                    </div>

                    <div className="bg-[#0F1B14] border border-[#B6F36B]/40 rounded-sm p-3">
                      <img
                        src={`data:image/png;base64,${result.mask_overlay_b64}`}
                        alt="U-Net Deforestation Mask"
                        className="w-full aspect-square object-cover rounded-sm border border-[#2B382E]"
                      />
                      <div className="mt-2.5 flex items-center justify-between text-xs font-mono">
                        <span className="text-[#B6F36B]">U-Net Mask Overlay</span>
                        <span className="text-red-400">Loss Highlighted</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Saved Reports / History Tab */
          <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm overflow-hidden">
            <div className="p-5 border-b border-[#2B382E] flex items-center justify-between">
              <div>
                <h2 className="text-lg font-serif text-[#F4F4EA]">
                  Saved Deforestation Reports
                </h2>
                <p className="text-xs text-[#A0ABA0] mt-0.5">
                  View or re-download past U-Net analysis checks.
                </p>
              </div>
            </div>

            {savedReports.length === 0 ? (
              <div className="p-12 text-center text-sm text-[#A0ABA0]">
                No saved reports yet. Run an analysis in the dashboard to save it here.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#2B382E] text-[11px] font-mono uppercase text-[#A0ABA0] bg-[#080F0B]/50">
                      <th className="py-3 px-4">Report ID</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Region</th>
                      <th className="py-3 px-4">Loss (ha)</th>
                      <th className="py-3 px-4">Severity</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2B382E]/60 text-sm">
                    {savedReports.map((rpt) => (
                      <tr key={rpt.report_id} className="hover:bg-[#183B28]/20">
                        <td className="py-3 px-4 font-mono text-xs text-[#B6F36B]">
                          {rpt.report_id}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#A0ABA0]">
                          {new Date(rpt.timestamp).toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-[#F4F4EA]">
                          {rpt.region}
                          <div className="text-[11px] font-mono text-[#6B7A6E]">
                            {rpt.patch_id}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono text-[#F4F4EA]">
                          {rpt.forest_loss_hectares.toFixed(2)} ha
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 text-[11px] font-mono border rounded-sm ${getSeverityBadge(
                              rpt.severity
                            )}`}
                          >
                            {rpt.severity}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => {
                                setResult(rpt);
                                setActiveTab('analyze');
                              }}
                              className="p-1.5 text-[#A0ABA0] hover:text-[#B6F36B] transition-colors"
                              title="View in Dashboard"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => downloadCSVReport(rpt, rpt.timestamp)}
                              className="p-1.5 text-[#A0ABA0] hover:text-[#B6F36B] transition-colors"
                              title="Download CSV"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => downloadPDFReport(rpt, rpt.timestamp)}
                              className="p-1.5 text-[#A0ABA0] hover:text-[#B6F36B] transition-colors"
                              title="Download PDF"
                            >
                              <FileText className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteReport(rpt.report_id)}
                              className="p-1.5 text-[#A0ABA0] hover:text-red-400 transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
