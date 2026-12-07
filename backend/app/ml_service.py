import base64
import io
from pathlib import Path
from typing import Dict, Any, Optional
import numpy as np
from PIL import Image
import tensorflow as tf

ARTIFACTS_DIR = Path(__file__).resolve().parent.parent / "artifacts"
MODEL_PATH = ARTIFACTS_DIR / "best_unet_joda.keras"
STATS_PATH = ARTIFACTS_DIR / "norm_stats.npz"
SAMPLES_DIR = ARTIFACTS_DIR / "samples"


class DeforestationMLService:
    def __init__(self):
        self.model: Optional[tf.keras.Model] = None
        self.mean: Optional[np.ndarray] = None
        self.std: Optional[np.ndarray] = None
        self._load_artifacts()

    def _load_artifacts(self) -> None:
        if MODEL_PATH.exists():
            self.model = tf.keras.models.load_model(MODEL_PATH, compile=False)
            print(f"[ML Service] Loaded U-Net model from {MODEL_PATH}")
        else:
            print(f"[ML Service] Model not found at {MODEL_PATH} — running in fallback mode.")

        if STATS_PATH.exists():
            stats = np.load(STATS_PATH)
            self.mean = np.squeeze(stats["mean"]).astype(np.float32)
            self.std = np.squeeze(stats["std"]).astype(np.float32)
            print(f"[ML Service] Loaded normalization stats from {STATS_PATH}")

    def _array_to_base64_png(self, rgb_uint8: np.ndarray) -> str:
        img = Image.fromarray(rgb_uint8.astype(np.uint8))
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        return base64.b64encode(buf.getvalue()).decode("utf-8")

    def _band4_to_rgb(self, patch_4band: np.ndarray) -> np.ndarray:
        """Converts [B2(Blue), B3(Green), B4(Red), B8(NIR)] into displayable RGB uint8."""
        rgb = patch_4band[:, :, [2, 1, 0]].astype(np.float32)  # R=B4, G=B3, B=B2
        p2, p98 = np.percentile(rgb, (2, 98))
        rgb = np.clip((rgb - p2) / (p98 - p2 + 1e-6), 0.0, 1.0)
        return (rgb * 255).astype(np.uint8)

    def _create_overlay(self, after_rgb: np.ndarray, binary_mask: np.ndarray) -> np.ndarray:
        """Highlights predicted deforested pixels in semi-transparent crimson red."""
        overlay = after_rgb.copy().astype(np.float32)
        red = np.array([239, 68, 68], dtype=np.float32)
        mask_bool = binary_mask > 0
        overlay[mask_bool] = 0.45 * overlay[mask_bool] + 0.55 * red
        return overlay.astype(np.uint8)

    def _load_or_synthesize_patch(self, patch_id: str) -> tuple[np.ndarray, bool]:
        sample_file = SAMPLES_DIR / f"{patch_id}.npy"
        if sample_file.exists():
            return np.load(sample_file).astype(np.float32), True

        # Deterministic synthetic 256x256x8 patch if sample .npy isn't added yet
        rng = np.random.default_rng(abs(hash(patch_id)) % (2**32))
        patch = rng.uniform(500, 2500, size=(256, 256, 8)).astype(np.float32)
        return patch, False

    def predict_patch(self, patch_id: str, threshold: float = 0.5) -> Dict[str, Any]:
        raw_patch, is_real_sample = self._load_or_synthesize_patch(patch_id)
        before_4b = raw_patch[:, :, :4]
        after_4b = raw_patch[:, :, 4:8]

        before_rgb = self._band4_to_rgb(before_4b)
        after_rgb = self._band4_to_rgb(after_4b)

        if self.model is not None:
            x = raw_patch.copy()
            if self.mean is not None and self.std is not None:
                x = (x - self.mean) / (self.std + 1e-6)
            prob_map = self.model.predict(np.expand_dims(x, axis=0), verbose=0)[0, :, :, 0]
            binary_mask = (prob_map >= threshold).astype(np.uint8)
            mode = "unet_live" if is_real_sample else "unet_live_synthetic_patch"
        else:
            binary_mask = np.zeros((256, 256), dtype=np.uint8)
            binary_mask[90:140, 100:150] = 1
            mode = "demo_fallback"

        overlay_rgb = self._create_overlay(after_rgb, binary_mask)

        total_pixels = int(binary_mask.size)
        deforested_pixels = int(binary_mask.sum())
        forest_loss_hectares = round(deforested_pixels * 0.01, 2)  # Sentinel-2 10m pixel = 0.01 ha
        forest_loss_percent = round((deforested_pixels / total_pixels) * 100, 2)

        return {
            "deforested_pixels": deforested_pixels,
            "total_pixels": total_pixels,
            "forest_loss_hectares": forest_loss_hectares,
            "forest_loss_percent": forest_loss_percent,
            "model_mode": mode,
            "before_image_b64": self._array_to_base64_png(before_rgb),
            "after_image_b64": self._array_to_base64_png(after_rgb),
            "mask_overlay_b64": self._array_to_base64_png(overlay_rgb),
        }


ml_service = DeforestationMLService()