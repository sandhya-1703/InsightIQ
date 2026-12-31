import json
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from pathlib import Path
from datetime import datetime
from uuid import uuid4
from io import BytesIO
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
# Cross-platform PDF font support
WINDOWS_FONT = Path("C:/Windows/Fonts/arial.ttf")
LINUX_FONT = Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")

if WINDOWS_FONT.exists():
    pdfmetrics.registerFont(TTFont("Arial", str(WINDOWS_FONT)))
    PDF_FONT = "Arial"
elif LINUX_FONT.exists():
    pdfmetrics.registerFont(TTFont("DejaVuSans", str(LINUX_FONT)))
    PDF_FONT = "DejaVuSans"
else:
    PDF_FONT = "Helvetica"
from backend.app.cleaning import analyze_data_quality, clean_dataset
from openpyxl.styles import Font, PatternFill, Border, Side, Alignment
from openpyxl.utils import get_column_letter

# Create the InsightIQ application
app = FastAPI(
    title="InsightIQ",
    description="Business Intelligence and Predictive Analytics Platform",
    version="1.0.0"
)
# Permanent dataset storage
UPLOAD_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
# Permanent report history storage
REPORT_HISTORY_FILE = (
    Path(__file__).resolve().parent.parent / "report_history.json"
)
def save_report_history(dataset_name, report_type, period):
    try:
        with open(REPORT_HISTORY_FILE, "r", encoding="utf-8") as file:
            history = json.load(file)

        history.insert(0, {
            "name": f"{period} {report_type} Report",
            "date": datetime.now().strftime("%d %b %Y"),
            "type": report_type,
            "status": "Ready"
        })

        with open(REPORT_HISTORY_FILE, "w", encoding="utf-8") as file:
            json.dump(history[:20], file, indent=4)

    except Exception as error:
        print(f"Report history error: {error}")

if not REPORT_HISTORY_FILE.exists():
    REPORT_HISTORY_FILE.write_text("[]", encoding="utf-8")
# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://insight-iq.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home API endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to InsightIQ!",
        "status": "Running successfully",
        "platform": "Business Intelligence and Predictive Analytics"
    }


# Health Check API
@app.get("/health")
def health_check():
    return {
        "application": "InsightIQ",
        "status": "Healthy",
        "backend": "Operational",
        "version": "1.0.0"
    }


# Dataset Upload API
@app.post("/upload")
async def upload_dataset(file: UploadFile = File(...)):

    allowed_extensions = [".csv", ".xlsx", ".xls"]
    file_extension = Path(file.filename).suffix.lower()

    if file_extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Only CSV and Excel files are supported."
        )

    try:
        contents = await file.read()
                # Save uploaded dataset permanently
        dataset_id = str(uuid4())
        stored_filename = f"{dataset_id}{file_extension}"
        stored_path = UPLOAD_DIR / stored_filename

        with open(stored_path, "wb") as stored_file:
            stored_file.write(contents)
        metadata_path = UPLOAD_DIR / f"{dataset_id}.json"

        with open(metadata_path, "w") as metadata_file:
            json.dump(
                {"original_filename": file.filename},
                metadata_file
            )

        if file_extension == ".csv":
            df = pd.read_csv(BytesIO(contents))
        else:
            df = pd.read_excel(BytesIO(contents))

        return {
            "filename": file.filename,
            "dataset_id": dataset_id,
            "message": "Dataset uploaded and processed successfully!",
            "total_rows": int(df.shape[0]),
            "total_columns": int(df.shape[1]),
            "column_names": [str(column) for column in df.columns],
            "missing_values": {
                str(column): int(count)
                for column, count in df.isnull().sum().items()
            },
            "duplicate_rows": int(df.duplicated().sum()),
            "preview": df.head(5).fillna("").astype(str).to_dict(
                orient="records"
            )
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Could not process file: {str(error)}"
        )


# Data Cleaning API
@app.post("/clean")
async def clean_uploaded_dataset(
    file: UploadFile = File(...),
    numeric_strategy: str = Form("median"),
    text_strategy: str = Form("unknown"),
    remove_duplicates: bool = Form(True)
):

    allowed_extensions = [".csv", ".xlsx", ".xls"]
    file_extension = Path(file.filename).suffix.lower()

    if file_extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Only CSV and Excel files are supported."
        )

    try:
        contents = await file.read()

        if file_extension == ".csv":
            df = pd.read_csv(BytesIO(contents))
        else:
            df = pd.read_excel(BytesIO(contents))

        # Analyze original dataset
        original_analysis = analyze_data_quality(df)

        # Clean dataset
        cleaned_df = clean_dataset(
            df,
            numeric_strategy=numeric_strategy,
            text_strategy=text_strategy,
            remove_duplicates=remove_duplicates
        )

        # Analyze cleaned dataset
        cleaned_analysis = analyze_data_quality(cleaned_df)

        return {
            "filename": file.filename,
            "message": "Dataset cleaned successfully!",
            "original_analysis": original_analysis,
            "cleaned_analysis": cleaned_analysis,
            "cleaned_preview": cleaned_df.head(5).fillna("").astype(str).to_dict(
                orient="records"
            ),
            "cleaned_data": cleaned_df.fillna("").astype(str).to_dict(
                orient="records"
                )
            }
    

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Could not clean dataset: {str(error)}"
        )
    
# Excel Report Generation API
@app.post("/reports/excel/{dataset_id}")
async def generate_excel_report(dataset_id: str, period: str = "Monthly"):

    try:
        if len(dataset_id) != 36:
            raise HTTPException(
                status_code=400,
                detail="Invalid dataset ID."
            )

        matching_files = list(UPLOAD_DIR.glob(f"{dataset_id}.*"))

        if not matching_files:
            raise HTTPException(
                status_code=404,
                detail="Saved dataset not found."
            )

        stored_path = matching_files[0]
        metadata_path = UPLOAD_DIR / f"{dataset_id}.json"
        original_filename = stored_path.name
        if metadata_path.exists():
            with open(metadata_path, "r") as metadata_file:
                metadata = json.load(metadata_file)
        original_filename = metadata.get(
            "original_filename",
            stored_path.name
        )
        file_extension = stored_path.suffix.lower()

        if file_extension == ".csv":
            df = pd.read_csv(stored_path)
        elif file_extension in [".xlsx", ".xls"]:
            df = pd.read_excel(stored_path)
        else:
            raise HTTPException(
                status_code=400,
                detail="Unsupported dataset format."
            )
        if period not in ["Monthly", "Quarterly", "Yearly"]:
            raise HTTPException(
                status_code=400,
                detail="Invalid report period. Choose Monthly, Quarterly or Yearly."
    )
                # Apply date-based report filtering
        date_filter_applied = False

        if "Order_Date" in df.columns:
            df["Order_Date"] = pd.to_datetime(
                df["Order_Date"],
                errors="coerce"
            )

            valid_dates = df["Order_Date"].dropna()

            if not valid_dates.empty:
                latest_date = valid_dates.max()

                if period == "Monthly":
                    df = df[
                        (df["Order_Date"].dt.year == latest_date.year) &
                        (df["Order_Date"].dt.month == latest_date.month)
                    ]

                elif period == "Quarterly":
                    df = df[
                        (df["Order_Date"].dt.year == latest_date.year) &
                        (df["Order_Date"].dt.quarter == latest_date.quarter)
                    ]

                elif period == "Yearly":
                    df = df[
                        df["Order_Date"].dt.year == latest_date.year
                    ]

                else:
                    raise HTTPException(
                        status_code=400,
                        detail="Invalid report period."
                    )

                date_filter_applied = True
                # Calculate business performance metrics
        total_orders = len(df)
        total_revenue = 0
        average_order_value = 0
        top_product = "Not available"
        top_region = "Not available"

        if "Quantity" in df.columns and "Price" in df.columns:
            quantity = pd.to_numeric(
                df["Quantity"], errors="coerce"
            ).fillna(0)

            price = pd.to_numeric(
                df["Price"], errors="coerce"
            ).fillna(0)

            sales_values = quantity * price
            total_revenue = float(sales_values.sum())

            if total_orders > 0:
                average_order_value = (
                    total_revenue / total_orders
                )

            if "Product" in df.columns:
                product_sales = sales_values.groupby(df["Product"]).sum()

                if not product_sales.empty:
                    top_product = str(product_sales.idxmax())

            if "Region" in df.columns:
                region_sales = sales_values.groupby(df["Region"]).sum()

                if not region_sales.empty:
                    top_region = str(region_sales.idxmax())
                    summary = pd.DataFrame({
                        "Metric": [
                "Dataset Name",
                "Report Period",
                "Date Filter Applied",
                "Total Rows",
                "Total Columns",
                "Missing Values",
                "Duplicate Rows",
                "Total Revenue",
                "Total Orders",
                "Average Order Value",
                "Top-Selling Product",
                "Best-Performing Region"
            ],
            "Value": [
                original_filename,
                period,
                "Yes" if date_filter_applied else "No",
                len(df),
                len(df.columns),
                int(df.isnull().sum().sum()),
                int(df.duplicated().sum()),
                total_revenue,
                total_orders,
                average_order_value,
                top_product,
                top_region
            ]
        })

        output = BytesIO()
        with pd.ExcelWriter(output, engine="openpyxl") as writer:
            summary.to_excel(
                writer,
                sheet_name="Report Summary",
                index=False
            )

            df.to_excel(
                writer,
                sheet_name="Dataset",
                index=False
            )

                       # Format Excel report headers
            for sheet_name in ["Report Summary", "Dataset"]:
                worksheet = writer.sheets[sheet_name]

                for cell in worksheet[1]:
                    cell.font = Font(
                        bold=True,
                        color="FFFFFF",
                        size=11
                    )
                    cell.fill = PatternFill(
                        start_color="2563EB",
                        end_color="2563EB",
                        fill_type="solid"
                    )
                    cell.alignment = Alignment(
                        horizontal="center"
                    )

            # Adjust column widths automatically
            for sheet_name in ["Report Summary", "Dataset"]:
                worksheet = writer.sheets[sheet_name]

                for column_cells in worksheet.columns:
                    max_length = 0
                    column_letter = get_column_letter(
                        column_cells[0].column
                    )

                    for cell in column_cells:
                        if cell.value is not None:
                            max_length = max(
                                max_length,
                                len(str(cell.value))
                            )

                    worksheet.column_dimensions[
                        column_letter
                    ].width = min(max_length + 4, 35)

            # Add borders to all cells
            thin_border = Border(
                left=Side(style="thin", color="D1D5DB"),
                right=Side(style="thin", color="D1D5DB"),
                top=Side(style="thin", color="D1D5DB"),
                bottom=Side(style="thin", color="D1D5DB")
            )

            for sheet_name in ["Report Summary", "Dataset"]:
                worksheet = writer.sheets[sheet_name]

                for row in worksheet.iter_rows():
                    for cell in row:
                        cell.border = thin_border

            # Format business metrics as Indian currency
            worksheet = writer.sheets["Report Summary"]

            for row in range(2, worksheet.max_row + 1):
                metric_name = worksheet.cell(row=row, column=1).value

                if metric_name in [
                    "Total Revenue",
                    "Average Order Value"
                ]:
                    worksheet.cell(
                        row=row,
                        column=2
                    ).number_format = '₹#,##,##0.00'

            # Freeze header row
            for sheet_name in ["Report Summary", "Dataset"]:
                worksheet = writer.sheets[sheet_name]
                worksheet.freeze_panes = "A2"
                        # Enable filters in Excel sheets
            for sheet_name in ["Report Summary", "Dataset"]:
                worksheet = writer.sheets[sheet_name]
                worksheet.auto_filter.ref = worksheet.dimensions

                    
        output.seek(0)
        save_report_history(
            original_filename,
    "Excel",
    period
)

        return StreamingResponse(
            output,
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={
                "Content-Disposition": 'attachment; filename="InsightIQ_Report.xlsx"'
            }
        )

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Could not generate report: {str(error)}"
        )
# PDF Report Generation API
@app.post("/reports/pdf/{dataset_id}")
async def generate_pdf_report(dataset_id: str, period: str = "Monthly"):

    try:
        if len(dataset_id) != 36:
            raise HTTPException(
                status_code=400,
                detail="Invalid dataset ID."
            )

        matching_files = list(UPLOAD_DIR.glob(f"{dataset_id}.*"))

        if not matching_files:
            raise HTTPException(
                status_code=404,
                detail="Saved dataset not found."
            )

        stored_path = matching_files[0]
        metadata_path = UPLOAD_DIR / f"{dataset_id}.json"
        original_filename = stored_path.name
        if metadata_path.exists():
            with open(metadata_path, "r") as metadata_file:
                metadata = json.load(metadata_file)
                original_filename = metadata.get(
            "original_filename",
            stored_path.name
        )
        file_extension = stored_path.suffix.lower()

        if file_extension == ".csv":
            df = pd.read_csv(stored_path)
        elif file_extension in [".xlsx", ".xls"]:
            df = pd.read_excel(stored_path)
        else:
            raise HTTPException(
                status_code=400,
                detail="Unsupported dataset format."
            )
        if period not in ["Monthly", "Quarterly", "Yearly"]:
            raise HTTPException(
        status_code=400,
        detail="Invalid report period. Choose Monthly, Quarterly or Yearly."
    )
                # Apply date-based report filtering
        date_filter_applied = False

        if "Order_Date" in df.columns:
            df["Order_Date"] = pd.to_datetime(
                df["Order_Date"],
                errors="coerce"
            )

            valid_dates = df["Order_Date"].dropna()

            if not valid_dates.empty:
                latest_date = valid_dates.max()

                if period == "Monthly":
                    df = df[
                        (df["Order_Date"].dt.year == latest_date.year) &
                        (df["Order_Date"].dt.month == latest_date.month)
                    ]

                elif period == "Quarterly":
                    df = df[
                        (df["Order_Date"].dt.year == latest_date.year) &
                        (df["Order_Date"].dt.quarter == latest_date.quarter)
                    ]

                elif period == "Yearly":
                    df = df[
                        df["Order_Date"].dt.year == latest_date.year
                    ]

                else:
                    raise HTTPException(
                        status_code=400,
                        detail="Invalid report period."
                    )

                date_filter_applied = True

        total_rows = len(df)
        total_columns = len(df.columns)
        missing_values = int(df.isnull().sum().sum())
        duplicate_rows = int(df.duplicated().sum())

        quality_score = (
            ((total_rows * total_columns - missing_values)
             / (total_rows * total_columns)) * 100
            if total_rows * total_columns > 0 else 100
        )

        output = BytesIO()

        document = SimpleDocTemplate(
            output,
            pagesize=A4,
            rightMargin=40,
            leftMargin=40,
            topMargin=40,
            bottomMargin=40
        )

        styles = getSampleStyleSheet()
        content = []

        content.append(
            Paragraph("InsightIQ Business Report", styles["Title"])
        )

        content.append(
            Paragraph(
                "Business Intelligence & Data Quality Analysis",
                styles["Heading2"]
            )
        )

        content.append(Spacer(1, 10))

        content.append(
            Paragraph(
                f"Generated On: {datetime.now().strftime('%d %B %Y, %I:%M %p')}",
                styles["Normal"]
            )
        )

        content.append(Spacer(1, 10))

        content.append(
            Paragraph(
                f"Dataset: {original_filename}",
                styles["Normal"]
            )
        )
        content.append(
    Paragraph(
        f"Report Period: {period}",
        styles["Normal"]
    )
)
        content.append(
            Paragraph(
        f"Date Filter Applied: {'Yes' if date_filter_applied else 'No'}",
        styles["Normal"]
    )
)

        content.append(Spacer(1, 15))

        content.append(
            Paragraph("Executive Summary", styles["Heading2"])
        )
                # Calculate business performance metrics
        total_orders = len(df)
        total_revenue = 0
        average_order_value = 0
        top_product = "Not available"
        top_region = "Not available"

        if "Quantity" in df.columns and "Price" in df.columns:
            quantity = pd.to_numeric(
                df["Quantity"], errors="coerce"
            ).fillna(0)

            price = pd.to_numeric(
                df["Price"], errors="coerce"
            ).fillna(0)

            sales_values = quantity * price
            total_revenue = float(sales_values.sum())

            if total_orders > 0:
                average_order_value = total_revenue / total_orders

            if "Product" in df.columns:
                product_sales = sales_values.groupby(
                    df["Product"]
                ).sum()

                if not product_sales.empty:
                    top_product = str(product_sales.idxmax())

            if "Region" in df.columns:
                region_sales = sales_values.groupby(
                    df["Region"]
                ).sum()

                if not region_sales.empty:
                    top_region = str(region_sales.idxmax())
        executive_summary = (
            f"The uploaded dataset contains {total_rows} records "
            f"across {total_columns} columns. "
            f"It contains {missing_values} missing values and "
            f"{duplicate_rows} duplicate records. "
            f"The overall data completeness score is "
            f"{quality_score:.2f}%. "
        )

        if missing_values > 0 or duplicate_rows > 0:
            executive_summary += (
                "Data cleaning is recommended to improve "
                "the overall dataset quality."
            )
        else:
            executive_summary += (
                "The dataset has no missing values or duplicate records."
            )

        content.append(
            Paragraph(executive_summary, styles["BodyText"])
        )

        content.append(Spacer(1, 20))

        content.append(
            Paragraph("Dataset Summary", styles["Heading2"])
        )
        summary_data = [
            ["Metric", "Value"],
            ["Total Rows", str(total_rows)],
            ["Total Columns", str(total_columns)],
            ["Missing Values", str(missing_values)],
            ["Duplicate Rows", str(duplicate_rows)],
            ["Data Quality Score", f"{quality_score:.2f}%"],
            ["Total Revenue", f"₹{total_revenue:,.2f}"],
            ["Total Orders", str(total_orders)],
            ["Average Order Value", f"₹{average_order_value:,.2f}"],
            ["Top-Selling Product", top_product],
            ["Best-Performing Region", top_region]
        ]

        summary_table = Table(summary_data, colWidths=[250, 180])

        summary_table.setStyle(TableStyle([
            ("FONTNAME", (0, 0), (-1, -1), PDF_FONT),
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2563EB")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
            ("PADDING", (0, 0), (-1, -1), 8),
            ("BACKGROUND", (0, 1), (-1, -1), colors.whitesmoke),
        ]))

        content.append(summary_table)

        quality_indicator = Table(
            [[f"DATA QUALITY SCORE: {quality_score:.2f}%"]],
            colWidths=[430]
        )

        quality_indicator.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#2563EB")),
            ("TEXTCOLOR", (0, 0), (-1, -1), colors.white),
            ("ALIGN", (0, 0), (-1, -1), "CENTER"),
            ("PADDING", (0, 0), (-1, -1), 12),
            ("FONTSIZE", (0, 0), (-1, -1), 12),
        ]))

        content.append(quality_indicator)
        content.append(Spacer(1, 25))

        content.append(
            Paragraph("Column Details", styles["Heading2"])
        )

        column_data = [
            ["Column Name", "Data Type", "Missing Values"]
        ]

        for column in df.columns:
            column_data.append([
                str(column),
                str(df[column].dtype),
                str(int(df[column].isnull().sum()))
            ])

        column_table = Table(
            column_data,
            colWidths=[170, 140, 120],
            repeatRows=1,
            hAlign="LEFT"
        )

        column_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1E293B")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
            ("PADDING", (0, 0), (-1, -1), 7),
            ("BACKGROUND", (0, 1), (-1, -1), colors.whitesmoke),
        ]))

        content.append(column_table)
        content.append(Spacer(1, 25))

        content.append(
            Paragraph("Dataset Preview (First 5 Rows)", styles["Heading2"])
        )

        preview_data = [
            [str(column) for column in df.columns]
        ]

        for _, row in df.head(5).iterrows():
            preview_data.append([
                str(value) if pd.notna(value) else "N/A"
                for value in row
            ])

        preview_table = Table(
            preview_data,
            repeatRows=1
        )

        preview_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2563EB")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
            ("PADDING", (0, 0), (-1, -1), 6),
            ("FONTSIZE", (0, 0), (-1, -1), 8),
            ("BACKGROUND", (0, 1), (-1, -1), colors.whitesmoke),
        ]))

        content.append(preview_table)

        def add_footer(canvas, document):
            canvas.saveState()
            canvas.setFont("Helvetica", 9)
            canvas.setFillColor(colors.grey)

            canvas.drawString(
                40, 25, "InsightIQ | Business Intelligence Platform"
            )

            canvas.drawRightString(
                A4[0] - 40, 40,
                f"Page {document.page}"
            )

            canvas.restoreState()

        document.build(
            content,
            onFirstPage=add_footer,
            onLaterPages=add_footer
        )
        

        output.seek(0)
        save_report_history(
    original_filename,
    "PDF",
    period
)

        return StreamingResponse(
            output,
            media_type="application/pdf",
            headers={
                "Content-Disposition":
                'attachment; filename="InsightIQ_Report.pdf"'
            }
        )

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Could not generate PDF report: {str(error)}"
        )
@app.get("/reports/history")
async def get_report_history():
    try:
        with open(REPORT_HISTORY_FILE, "r", encoding="utf-8") as file:
            history = json.load(file)

        return {
            "reports": history
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Could not load report history: {str(error)}"
        )
@app.delete("/reports/history")
async def clear_report_history():
    try:
        with open(REPORT_HISTORY_FILE, "w", encoding="utf-8") as file:
            json.dump([], file)

        return {
            "message": "Report history cleared successfully."
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Could not clear report history: {str(error)}"
        )
@app.get("/analytics/sales/{dataset_id}")
async def sales_analytics(dataset_id: str):

    try:
        # Validate dataset ID
        if len(dataset_id) != 36:
            raise HTTPException(
                status_code=400,
                detail="Invalid dataset ID."
            )

        # Find saved dataset
        matching_files = list(UPLOAD_DIR.glob(f"{dataset_id}.*"))

        if not matching_files:
            raise HTTPException(
                status_code=404,
                detail="Saved dataset not found."
            )

        stored_path = matching_files[0]
        file_extension = stored_path.suffix.lower()

        if file_extension not in [".csv", ".xlsx", ".xls"]:
            raise HTTPException(
                status_code=400,
                detail="Unsupported dataset format."
            )

        # Read saved dataset
        if file_extension == ".csv":
            df = pd.read_csv(stored_path)
        else:
            df = pd.read_excel(stored_path)

        # Validate required columns
        required_columns = ["Quantity", "Price"]

        for column in required_columns:
            if column not in df.columns:
                raise HTTPException(
                    status_code=400,
                    detail=f"Missing required column: {column}"
                )

        # Calculate sales
        df["Quantity"] = pd.to_numeric(
            df["Quantity"], errors="coerce"
        )

        df["Price"] = pd.to_numeric(
            df["Price"], errors="coerce"
        )

        df["Sales"] = df["Quantity"] * df["Price"]

        valid_sales = df["Sales"].dropna()

        total_sales = float(valid_sales.sum())
        total_orders = int(len(valid_sales))

        average_order_value = (
            total_sales / total_orders if total_orders else 0
        )

        # Monthly Sales
        monthly_sales = []

        if "Order_Date" in df.columns:
            df["Order_Date"] = pd.to_datetime(
                df["Order_Date"], errors="coerce"
            )

            monthly = (
                df.dropna(subset=["Order_Date", "Sales"])
                .groupby(
                    df["Order_Date"].dt.to_period("M")
                )["Sales"]
                .sum()
            )

            monthly_sales = [
                {
                    "month": str(month),
                    "sales": float(sales)
                }
                for month, sales in monthly.items()
            ]

        # Sales by Product
        product_sales = []

        if "Product" in df.columns:
            product_data = (
                df.dropna(subset=["Product", "Sales"])
                .groupby("Product")["Sales"]
                .sum()
            )

            product_sales = [
                {
                    "product": str(product),
                    "sales": float(sales)
                }
                for product, sales in product_data.items()
            ]

        # Sales by Region
        region_sales = []

        if "Region" in df.columns:
            region_data = (
                df.dropna(subset=["Region", "Sales"])
                .groupby("Region")["Sales"]
                .sum()
            )

            region_sales = [
                {
                    "region": str(region),
                    "sales": float(sales)
                }
                for region, sales in region_data.items()
            ]

        # Top-performing Product
        top_product = (
            max(product_sales, key=lambda item: item["sales"])
            if product_sales else None
        )

        # Best-performing Region
        top_region = (
            max(region_sales, key=lambda item: item["sales"])
            if region_sales else None
        )

        return {
            "total_sales": total_sales,
            "total_orders": total_orders,
            "average_order_value": average_order_value,
            "monthly_sales": monthly_sales,
            "product_sales": product_sales,
            "region_sales": region_sales,
            "top_product": top_product,
            "top_region": top_region,
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Sales analytics failed: {str(error)}"
        )
    
@app.get("/analytics/orders/{dataset_id}")
async def orders_analytics(dataset_id: str):

    try:
        if len(dataset_id) != 36:
            raise HTTPException(
                status_code=400,
                detail="Invalid dataset ID."
            )

        matching_files = list(UPLOAD_DIR.glob(f"{dataset_id}.*"))

        if not matching_files:
            raise HTTPException(
                status_code=404,
                detail="Saved dataset not found."
            )

        stored_path = matching_files[0]
        file_extension = stored_path.suffix.lower()

        if file_extension == ".csv":
            df = pd.read_csv(stored_path)
        elif file_extension in [".xlsx", ".xls"]:
            df = pd.read_excel(stored_path)
        else:
            raise HTTPException(
                status_code=400,
                detail="Unsupported dataset format."
            )

        required_columns = ["Order_ID", "Quantity", "Price"]

        for column in required_columns:
            if column not in df.columns:
                raise HTTPException(
                    status_code=400,
                    detail=f"Missing required column: {column}"
                )

        df["Quantity"] = pd.to_numeric(
            df["Quantity"], errors="coerce"
        )

        df["Price"] = pd.to_numeric(
            df["Price"], errors="coerce"
        )

        df["Amount"] = df["Quantity"] * df["Price"]

        orders = []

        for _, row in df.iterrows():
            orders.append({
                "id": str(row["Order_ID"]),
                "customer": (
                    str(row["Customer"])
                    if "Customer" in df.columns
                    and pd.notna(row.get("Customer"))
                    else "Not provided"
                ),
                "product": (
                    str(row["Product"])
                    if "Product" in df.columns
                    and pd.notna(row.get("Product"))
                    else "Not provided"
                ),
                "amount": (
                    float(row["Amount"])
                    if pd.notna(row["Amount"])
                    else 0
                ),
                "status": (
                    str(row["Status"])
                    if "Status" in df.columns
                    and pd.notna(row.get("Status"))
                    else "Not provided"
                )
            })

        return {
            "total_orders": len(orders),
            "orders": orders
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Orders analytics failed: {str(error)}"
        )
    
@app.get("/analytics/customers/{dataset_id}")
async def customers_analytics(dataset_id: str):

    try:
        if len(dataset_id) != 36:
            raise HTTPException(
                status_code=400,
                detail="Invalid dataset ID."
            )

        matching_files = list(UPLOAD_DIR.glob(f"{dataset_id}.*"))

        if not matching_files:
            raise HTTPException(
                status_code=404,
                detail="Saved dataset not found."
            )

        stored_path = matching_files[0]
        file_extension = stored_path.suffix.lower()

        if file_extension == ".csv":
            df = pd.read_csv(stored_path)
        elif file_extension in [".xlsx", ".xls"]:
            df = pd.read_excel(stored_path)
        else:
            raise HTTPException(
                status_code=400,
                detail="Unsupported dataset format."
            )

        if "Customer" not in df.columns:
            return {
                "has_customer_data": False,
                "total_customers": 0,
                "new_customers": 0,
                "returning_customers": 0,
                "customers": []
            }

        df["Quantity"] = (
            pd.to_numeric(df["Quantity"], errors="coerce")
            if "Quantity" in df.columns
            else 0
        )

        df["Price"] = (
            pd.to_numeric(df["Price"], errors="coerce")
            if "Price" in df.columns
            else 0
        )

        df["Amount"] = df["Quantity"] * df["Price"]

        df = df.dropna(subset=["Customer"])
        df["Customer"] = df["Customer"].astype(str).str.strip()
        df = df[df["Customer"] != ""]

        customer_data = (
            df.groupby("Customer")
            .agg(
                orders=("Customer", "size"),
                spent=("Amount", "sum")
            )
            .reset_index()
        )

        customer_data = customer_data.sort_values(
            by="spent",
            ascending=False
        )

        customers = []

        for _, row in customer_data.iterrows():
            customers.append({
                "name": str(row["Customer"]),
                "orders": int(row["orders"]),
                "spent": float(row["spent"]),
                "type": (
                    "Returning"
                    if row["orders"] > 1
                    else "New"
                )
            })

        total_customers = len(customers)

        returning_customers = sum(
            1 for customer in customers
            if customer["type"] == "Returning"
        )

        new_customers = total_customers - returning_customers

        return {
            "has_customer_data": True,
            "total_customers": total_customers,
            "new_customers": new_customers,
            "returning_customers": returning_customers,
            "customers": customers
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Customer analytics failed: {str(error)}"
        )
@app.get("/analytics/forecast/{dataset_id}")
async def forecast_analytics(dataset_id: str):

    try:
        if len(dataset_id) != 36:
            raise HTTPException(
                status_code=400,
                detail="Invalid dataset ID."
            )

        matching_files = list(UPLOAD_DIR.glob(f"{dataset_id}.*"))

        if not matching_files:
            raise HTTPException(
                status_code=404,
                detail="Saved dataset not found."
            )

        stored_path = matching_files[0]
        file_extension = stored_path.suffix.lower()

        if file_extension == ".csv":
            df = pd.read_csv(stored_path)
        elif file_extension in [".xlsx", ".xls"]:
            df = pd.read_excel(stored_path)
        else:
            raise HTTPException(
                status_code=400,
                detail="Unsupported dataset format."
            )

        required_columns = ["Quantity", "Price"]

        for column in required_columns:
            if column not in df.columns:
                raise HTTPException(
                    status_code=400,
                    detail=f"Missing required column: {column}"
                )

        df["Quantity"] = pd.to_numeric(
            df["Quantity"], errors="coerce"
        )

        df["Price"] = pd.to_numeric(
            df["Price"], errors="coerce"
        )

        df["Sales"] = df["Quantity"] * df["Price"]

        valid_sales = df["Sales"].dropna()

        if len(valid_sales) < 2:
            raise HTTPException(
                status_code=400,
                detail="At least two valid sales records are required for forecasting."
            )

        historical_sales = [
            float(value) for value in valid_sales.tolist()
        ]

        average_sales = sum(historical_sales) / len(historical_sales)
        predicted_sales = [
            average_sales
            for _ in range(4)
        ]

        growth_rate = None
        return {
            "historical_sales": historical_sales,
            "predicted_sales": predicted_sales,
            "average_sales": float(average_sales),
            "growth_rate": None,
            "predicted_total": float(sum(predicted_sales)),
            "forecast_periods": [
                "Period 1",
                "Period 2",
                "Period 3",
                "Period 4"
            ]
        }
    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Forecast calculation failed: {str(error)}"
        )
