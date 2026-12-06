
import pandas as pd


def check_data_quality(df: pd.DataFrame):

    # Missing-value analysis
    missing_values = df.isnull().sum().to_dict()

    columns_with_missing_values = {
        str(column): int(count)
        for column, count in missing_values.items()
        if count > 0
    }

    total_missing_values = int(df.isnull().sum().sum())

    # Duplicate-row analysis
    duplicate_rows = int(df.duplicated().sum())

    # Dataset statistics
    total_rows = len(df)
    total_columns = len(df.columns)
    total_cells = total_rows * total_columns

    # Completeness percentage
    completeness = (
        round(
            ((total_cells - total_missing_values) / total_cells) * 100,
            2
        )
        if total_cells > 0 else 0
    )

    # Duplicate percentage
    duplicate_percentage = (
        round((duplicate_rows / total_rows) * 100, 2)
        if total_rows > 0 else 0
    )

    # Column-level missing-value analysis
    missing_values_per_column = {
        str(column): int(count)
        for column, count in missing_values.items()
    }

    # Overall quality status
    quality_status = (
        "Issues found"
        if total_missing_values > 0 or duplicate_rows > 0
        else "Clean"
    )

    return {
        "total_rows": total_rows,
        "total_columns": total_columns,
        "total_missing_values": total_missing_values,
        "missing_values_per_column": missing_values_per_column,
        "columns_with_missing_values": columns_with_missing_values,
        "duplicate_rows": duplicate_rows,
        "completeness": completeness,
        "duplicate_percentage": duplicate_percentage,
        "quality_status": quality_status
    }
