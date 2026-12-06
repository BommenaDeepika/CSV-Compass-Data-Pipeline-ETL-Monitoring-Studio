
import pandas as pd


def profile_dataframe(df: pd.DataFrame):

    profile = {}

    for column in df.columns:

        series = df[column]

        # Basic column statistics
        column_profile = {
            "data_type": str(series.dtype),
            "missing_values": int(series.isnull().sum()),
            "unique_values": int(series.nunique()),
            "completeness": round(
                (series.notnull().sum() / len(df)) * 100, 2
            ) if len(df) > 0 else 0
        }

        # Numeric column statistics
        if pd.api.types.is_numeric_dtype(series):

            column_profile.update({
                "min": (
                    float(series.min())
                    if pd.notna(series.min()) else None
                ),
                "max": (
                    float(series.max())
                    if pd.notna(series.max()) else None
                ),
                "mean": (
                    float(series.mean())
                    if pd.notna(series.mean()) else None
                ),
                "median": (
                    float(series.median())
                    if pd.notna(series.median()) else None
                ),
                "standard_deviation": (
                    float(series.std())
                    if pd.notna(series.std()) else None
                )
            })

        # Text and categorical statistics
        else:

            column_profile["most_frequent_value"] = (
                str(series.mode().iloc[0])
                if not series.mode().empty else None
            )

        profile[str(column)] = column_profile

    # Dataset-level statistics
    total_rows = len(df)
    total_columns = len(df.columns)
    duplicate_rows = int(df.duplicated().sum())

    total_cells = total_rows * total_columns
    missing_cells = int(df.isnull().sum().sum())

    completeness = (
        round(
            ((total_cells - missing_cells) / total_cells) * 100,
            2
        )
        if total_cells > 0 else 0
    )

    return {
        "total_rows": total_rows,
        "total_columns": total_columns,
        "duplicate_rows": duplicate_rows,
        "missing_values": missing_cells,
        "completeness": completeness,
        "column_profiles": profile
    }
