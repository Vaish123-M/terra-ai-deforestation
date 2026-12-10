
import base64
import io
from pathlib import Path
from typing import Dict, Any, Optional

import numpy as np
import tensorflow as tf
from PIL import Image

from app.preprocessing import (
    load_satellite_patch,
    normalize_satellite_patch
)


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
        # Load trained U-Net model
        if not MODEL_PATH.is_file():
            raise FileNotFoundError(
                f"U-Net model not found at {MODEL_PATH}"
            )

        self.model = tf.keras.models.load_model(
            MODEL_PATH,
            compile=False
        )

        print(f"[ML Service] Loaded U-Net model from {MODEL_PATH}")

        # Load normalization statistics
        if not STATS_PATH.is_file():
            raise FileNotFoundError(
                f"Normalization stats not found at {STATS_PATH}"
            )

        with np.load(STATS_PATH) as stats:
            self.mean = np.squeeze(
                stats["mean"]
            ).astype(np.float32)

            self.std = np.squeeze(
                stats["std"]
            ).astype(np.float32)

        # Validate normalization statistics
        if self.mean.shape != (8,) or self.std.shape != (8,):
            raise ValueError(
                "Normalization mean and std must each contain 8 channel values"
            )

        if not np.isfinite(self.mean).all() or not np.isfinite(self.std).all():
            raise ValueError(
                "Normalization mean and std must contain only finite values"
            )

        if np.any(self.std <= 0):
            raise ValueError(
                "Normalization std values must be greater than zero"
            )

        print(
            f"[ML Service] Loaded normalization stats from {STATS_PATH}"
        )

    def _array_to_base64_png(self, rgb_uint8: np.ndarray) -> str:
        """Converts an RGB image into a Base64-encoded PNG."""

        img = Image.fromarray(rgb_uint8.astype(np.uint8))

        buffer = io.BytesIO()
        img.save(buffer, format="PNG")

        return base64.b64encode(
            buffer.getvalue()
        ).decode("utf-8")

    def _band4_to_rgb(self, patch_4band: np.ndarray) -> np.ndarray:
        """
        Converts [B2, B3, B4, B8] satellite bands
        into displayable RGB uint8.
        """

        rgb = patch_4band[:, :, [2, 1, 0]].astype(np.float32)

        p2, p98 = np.percentile(rgb, (2, 98))

        rgb = np.clip(
            (rgb - p2) / (p98 - p2 + 1e-6),
            0.0,
            1.0
        )

        return (rgb * 255).astype(np.uint8)

    def _create_overlay(
        self,
        after_rgb: np.ndarray,
        binary_mask: np.ndarray
    ) -> np.ndarray:
        """Highlights predicted deforested pixels in crimson red."""

        overlay = after_rgb.copy().astype(np.float32)

        red = np.array([239, 68, 68], dtype=np.float32)

        mask_bool = binary_mask > 0

        overlay[mask_bool] = (
            0.45 * overlay[mask_bool] +
            0.55 * red
        )

        return overlay.astype(np.uint8)

    def _load_patch(self, patch_id: str) -> np.ndarray:
        """Loads and validates the satellite patch."""

        return load_satellite_patch(
            patch_id=patch_id,
            samples_dir=SAMPLES_DIR,
            artifacts_dir=ARTIFACTS_DIR
        )

    def predict_patch(
        self,
        patch_id: str,
        threshold: float = 0.5
    ) -> Dict[str, Any]:
        """Runs U-Net prediction on a satellite patch."""

        # Load raw satellite patch
        raw_patch = self._load_patch(patch_id)

        # Separate before and after satellite bands
        before_4b = raw_patch[:, :, :4]
        after_4b = raw_patch[:, :, 4:8]

        # Generate RGB images for visualization
        before_rgb = self._band4_to_rgb(before_4b)
        after_rgb = self._band4_to_rgb(after_4b)

        # Check model and normalization availability
        if (
            self.model is None
            or self.mean is None
            or self.std is None
        ):
            raise RuntimeError(
                "U-Net model and normalization stats must be loaded before prediction"
            )

        # Normalize satellite patch
        x = normalize_satellite_patch(
            patch=raw_patch,
            mean=self.mean,
            std=self.std
        )

        # Run U-Net prediction
        predictions = self.model.predict(
            np.expand_dims(x, axis=0),
            verbose=0
        )

        # Validate model output
        if predictions.shape != (1, 256, 256, 1):
            raise ValueError(
                f"U-Net output must have shape (1, 256, 256, 1), "
                f"got {predictions.shape}"
            )

        # Generate binary deforestation mask
        prob_map = predictions[0, :, :, 0]

        binary_mask = (
            prob_map >= threshold
        ).astype(np.uint8)

        # Generate visualization overlay
        overlay_rgb = self._create_overlay(
            after_rgb,
            binary_mask
        )

        # Calculate deforestation metrics
        total_pixels = int(binary_mask.size)

        deforested_pixels = int(binary_mask.sum())

        forest_loss_hectares = round(
            deforested_pixels * 0.01,
            2
        )

        forest_loss_percent = round(
            (deforested_pixels / total_pixels) * 100,
            2
        )

        # Return prediction results
        return {
            "deforested_pixels": deforested_pixels,
            "total_pixels": total_pixels,
            "forest_loss_hectares": forest_loss_hectares,
            "forest_loss_percent": forest_loss_percent,
            "model_mode": "unet_live",
            "before_image_b64": self._array_to_base64_png(
                before_rgb
            ),
            "after_image_b64": self._array_to_base64_png(
                after_rgb
            ),
            "mask_overlay_b64": self._array_to_base64_png(
                overlay_rgb
            ),
        }


# Initialize ML service
ml_service = DeforestationMLService()
