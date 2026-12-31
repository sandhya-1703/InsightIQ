
import pandas as pd


def analyze_data_quality(df):

    total_rows = len(df)
    total_columns = len(df.columns)

    # Count missing values
    missing_values = df.isnull().sum().to_dict()

    total_missing = int(df.isnull().sum().sum())

    # Count duplicate rows
    duplicate_rows = int(df.duplicated().sum())

    # Calculate total cells
    total_cells = total_rows * total_columns

    # Calculate data quality score
    if total_cells == 0:
        quality_score = 0
    else:
        valid_cells = total_cells - total_missing
        quality_score = round((valid_cells / total_cells) * 100, 2)

    # Detect column data types
    data_types = {
        str(column): str(dtype)
        for column, dtype in df.dtypes.items()
    }

    return {
        "total_rows": total_rows,
        "total_columns": total_columns,
        "missing_values": {
            str(column): int(count)
            for column, count in missing_values.items()
        },
        "total_missing_values": total_missing,
        "duplicate_rows": duplicate_rows,
        "data_quality_score": quality_score,
        "data_types": data_types
    }


def clean_dataset(
    df,
    numeric_strategy="median",
    text_strategy="unknown",
    remove_duplicates=True
):

    cleaned_df = df.copy()

    # Remove duplicate rows
    if remove_duplicates:
        cleaned_df = cleaned_df.drop_duplicates()

    # Handle missing numeric values
    for column in cleaned_df.select_dtypes(include="number").columns:

        if numeric_strategy == "mean":
            fill_value = cleaned_df[column].mean()

        elif numeric_strategy == "median":
            fill_value = cleaned_df[column].median()

        elif numeric_strategy == "mode":
            modes = cleaned_df[column].mode()
            fill_value = modes.iloc[0] if not modes.empty else 0

        else:
            raise ValueError("Invalid numeric strategy")

        cleaned_df[column] = cleaned_df[column].fillna(fill_value)

    # Handle missing text values
    for column in cleaned_df.select_dtypes(include="object").columns:

        if text_strategy == "mode":
            modes = cleaned_df[column].mode()
            fill_value = modes.iloc[0] if not modes.empty else "Unknown"

        elif text_strategy == "unknown":
            fill_value = "Unknown"

        else:
            raise ValueError("Invalid text strategy")

        cleaned_df[column] = cleaned_df[column].fillna(fill_value)

    return cleaned_df