import csv
import base64
import io

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    Image,
)


def decode_base64_image(image_b64):
    """
    Decode a Base64 image and return it as a file-like object.
    """
    if not image_b64:
        return None

    try:
        # Handle Base64 strings containing a data URI prefix
        if "," in image_b64:
            image_b64 = image_b64.split(",", 1)[1]

        image_data = base64.b64decode(image_b64)

        return io.BytesIO(image_data)

    except Exception:
        return None


def generate_pdf_report(report):
    """
    Generate a PDF report from a saved AnalysisReport object.
    """

    buffer = io.BytesIO()

    pdf = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40,
    )

    styles = getSampleStyleSheet()

    content = []

    # Project heading
    content.append(
        Paragraph("TERRA AI", styles["Title"])
    )

    content.append(
        Paragraph(
            "Satellite-Based Deforestation Detection and Mapping",
            styles["Heading2"],
        )
    )

    content.append(Spacer(1, 20))

    # Report details
    content.append(
        Paragraph("Analysis Report", styles["Heading1"])
    )

    report_data = [
        ["Report ID", report.report_id],
        ["Region", report.region],
        ["Region ID", report.region_id],
        ["Coordinates", report.coordinates or "Not available"],
        ["Patch ID", report.patch_id],
        ["Analysis Date", str(report.created_at)],
        ["Deforested Pixels", str(report.deforested_pixels)],
        ["Total Pixels", str(report.total_pixels)],
        ["Forest Loss", f"{report.forest_loss_hectares:.2f} hectares"],
        ["Forest Loss Percentage", f"{report.forest_loss_percent:.2f}%"],
        ["Severity", report.severity],
        ["Model Mode", report.model_mode or "Not available"],
    ]

    table = Table(
        report_data,
        colWidths=[160, 300],
    )

    table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (0, -1), colors.lightgrey),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
            ("PADDING", (0, 0), (-1, -1), 8),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ])
    )

    content.append(table)

    content.append(Spacer(1, 25))

    # Prediction images
    images = [
        ("Before Satellite Image", report.before_image_b64),
        ("After Satellite Image", report.after_image_b64),
        ("Predicted Deforestation Mask", report.mask_overlay_b64),
    ]

    for title, image_b64 in images:

        image_buffer = decode_base64_image(image_b64)

        if image_buffer is None:
            continue

        content.append(
            Paragraph(title, styles["Heading2"])
        )

        try:
            img = Image(image_buffer, width=400, height=250)
            img.hAlign = "CENTER"

            content.append(img)
            content.append(Spacer(1, 15))

        except Exception:
            content.append(
                Paragraph(
                    "Image could not be displayed.",
                    styles["Normal"],
                )
            )

    # Generate PDF
    pdf.build(content)

    buffer.seek(0)

    return buffer


def generate_csv_report(report):
    """
    Generate a UTF-8 CSV report from a saved AnalysisReport object.
    UTF-8 BOM ensures Excel displays special characters correctly.
    """

    buffer = io.StringIO()

    writer = csv.writer(buffer)

    writer.writerow([
        "Report ID",
        "Region",
        "Region ID",
        "Coordinates",
        "Patch ID",
        "Analysis Date",
        "Deforested Pixels",
        "Total Pixels",
        "Forest Loss (Hectares)",
        "Forest Loss Percentage",
        "Severity",
        "Model Mode"
    ])

    writer.writerow([
        report.report_id,
        report.region,
        report.region_id,
        report.coordinates or "Not available",
        report.patch_id,
        report.created_at.strftime("%Y-%m-%d %H:%M:%S") if report.created_at else "",
        report.deforested_pixels,
        report.total_pixels,
        report.forest_loss_hectares,
        report.forest_loss_percent,
        report.severity,
        report.model_mode or "Not available"
    ])

    return "\ufeff" + buffer.getvalue()

