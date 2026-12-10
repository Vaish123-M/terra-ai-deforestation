from pathlib import Path
import numpy as np


def load_satellite_patch(
    patch_id: str,
    samples_dir: Path,
    artifacts_dir: Path
) -> np.ndarray:
    """
    Loads and validates a preprocessed 8-band satellite patch.
    """

    sample_file = samples_dir / f"{patch_id}.npy"

    if not sample_file.is_file():
        legacy_sample_file = artifacts_dir / f"{patch_id}.npy"

        if legacy_sample_file.is_file():
            sample_file = legacy_sample_file
        else:
            raise FileNotFoundError(
                f"Sample patch not found: {sample_file}"
            )

    patch = np.load(
        sample_file,
        allow_pickle=False
    ).astype(np.float32)

    if patch.shape != (256, 256, 8):
        raise ValueError(
            f"Sample patch must have shape (256, 256, 8), "
            f"got {patch.shape}"
        )

    if not np.isfinite(patch).all():
        raise ValueError(
            f"Sample patch {sample_file} contains non-finite values"
        )

    return patch


def normalize_satellite_patch(
    patch: np.ndarray,
    mean: np.ndarray,
    std: np.ndarray
) -> np.ndarray:
    """
    Normalizes the 8 spectral channels using saved statistics.
    """

    if mean.shape != (8,) or std.shape != (8,):
        raise ValueError(
            "Normalization mean and std must each contain 8 channel values"
        )

    if not np.isfinite(mean).all() or not np.isfinite(std).all():
        raise ValueError(
            "Normalization mean and std must contain only finite values"
        )

    if np.any(std <= 0):
        raise ValueError(
            "Normalization std values must be greater than zero"
        )

    if patch.shape != (256, 256, 8):
        raise ValueError(
            "Input patch must have shape (256, 256, 8)"
        )

    normalized_patch = (
        patch - mean.reshape((1, 1, 8))
    ) / std.reshape((1, 1, 8))

    return normalized_patch.astype(np.float32)