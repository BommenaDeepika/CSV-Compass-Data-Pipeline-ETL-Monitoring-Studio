
import pandas as pd


def apply_transformations(df, operations, validation_report=None):

    if validation_report is None:
        validation_report = []

    if not isinstance(operations, list):
        raise ValueError("Operations must be provided as a list")

    for operation in operations:

        if not isinstance(operation, dict):
            raise ValueError("Each operation must be an object")

        action = operation.get("action")

        # 1. Remove duplicate rows
        if action == "remove_duplicates":

            df = df.drop_duplicates()

        # 2. Handle missing values
        elif action == "fill_missing":

            column = operation.get("column")
            strategy = operation.get("strategy", "zero")

            if not column:
                raise ValueError("Column is required for fill_missing")

            if column not in df.columns:
                raise ValueError(f"Column not found: {column}")

            if strategy == "zero":

                df[column] = df[column].fillna(0)

            elif strategy == "mean":

                if not pd.api.types.is_numeric_dtype(df[column]):
                    raise ValueError(
                        f"Mean strategy requires a numeric column: {column}"
                    )

                value = df[column].mean()

                if pd.notna(value):
                    df[column] = df[column].fillna(value)

            elif strategy == "median":

                if not pd.api.types.is_numeric_dtype(df[column]):
                    raise ValueError(
                        f"Median strategy requires a numeric column: {column}"
                    )

                value = df[column].median()

                if pd.notna(value):
                    df[column] = df[column].fillna(value)

            elif strategy == "mode":

                modes = df[column].mode()

                if not modes.empty:
                    df[column] = df[column].fillna(modes.iloc[0])

            elif strategy == "drop":

                df = df.dropna(subset=[column])

            else:
                raise ValueError(
                    f"Unsupported missing value strategy: {strategy}"
                )

        # 3. Trim whitespace
        elif action == "trim_whitespace":

            for column in df.select_dtypes(
                include=["object", "string"]
            ).columns:

                df[column] = df[column].apply(
                    lambda value: value.strip()
                    if isinstance(value, str)
                    else value
                )

        # 4. Validate data types
        elif action == "validate_data_types":

            requested_columns = operation.get(
                "columns",
                list(df.columns)
            )

            requested_types = operation.get("types", {})

            if isinstance(requested_columns, str):
                raise ValueError("Columns must be provided as a list")

            if not isinstance(requested_columns, (list, tuple)):
                raise ValueError("Invalid columns configuration")

            if not isinstance(requested_types, dict):
                raise ValueError("Types must be provided as an object")

            for column in requested_columns:

                if column not in df.columns:
                    raise ValueError(f"Column not found: {column}")

            type_mapping = {}

            for column in requested_columns:

                expected_type = requested_types.get(column)

                if expected_type:
                    type_mapping[column] = expected_type

            # Automatic numeric inference
            if not type_mapping:

                for column in requested_columns:

                    non_empty = df[column].dropna()

                    if len(non_empty) < 2:
                        continue

                    converted = pd.to_numeric(
                        non_empty,
                        errors="coerce"
                    )

                    numeric_ratio = (
                        converted.notna().sum() / len(non_empty)
                    )

                    if numeric_ratio >= 0.70:
                        type_mapping[column] = "numeric"

            # Apply validation and conversion
            for column, expected_type in type_mapping.items():

                original_values = df[column]

                if expected_type in ("numeric", "integer"):

                    converted = pd.to_numeric(
                        original_values,
                        errors="coerce"
                    )

                    if expected_type == "integer":

                        invalid_mask = (
                            original_values.notna()
                            & (
                                converted.isna()
                                | (converted % 1 != 0)
                            )
                        )

                        converted = converted.where(
                            converted.isna()
                            | (converted % 1 == 0)
                        )

                    else:

                        invalid_mask = (
                            original_values.notna()
                            & converted.isna()
                        )

                    invalid_values = original_values[invalid_mask]

                    if not invalid_values.empty:

                        validation_report.append({
                            "column": column,
                            "expected_type": expected_type,
                            "invalid_count": int(len(invalid_values)),
                            "invalid_values": [
                                str(value)
                                for value in invalid_values.tolist()
                            ]
                        })

                    df[column] = converted

                elif expected_type == "string":

                    df[column] = original_values.astype("string")

                elif expected_type == "datetime":

                    converted = pd.to_datetime(
                        original_values,
                        errors="coerce"
                    )

                    invalid_mask = (
                        original_values.notna()
                        & converted.isna()
                    )

                    invalid_values = original_values[invalid_mask]

                    if not invalid_values.empty:

                        validation_report.append({
                            "column": column,
                            "expected_type": "datetime",
                            "invalid_count": int(len(invalid_values)),
                            "invalid_values": [
                                str(value)
                                for value in invalid_values.tolist()
                            ]
                        })

                    df[column] = converted

                else:

                    raise ValueError(
                        f"Unsupported data type: {expected_type}"
                    )

        # 5. Rename column
        elif action == "rename_column":

            old_name = operation.get("old_name")
            new_name = operation.get("new_name")

            if not old_name or not new_name:
                raise ValueError(
                    "Both old_name and new_name are required"
                )

            if old_name not in df.columns:
                raise ValueError(
                    f"Column not found: {old_name}"
                )

            if new_name in df.columns and new_name != old_name:
                raise ValueError(
                    f"Column already exists: {new_name}"
                )

            df = df.rename(
                columns={old_name: new_name}
            )

        # 6. Drop column
        elif action == "drop_column":

            column = operation.get("column")

            if not column:
                raise ValueError(
                    "Column is required for drop_column"
                )

            if column not in df.columns:
                raise ValueError(
                    f"Column not found: {column}"
                )

            df = df.drop(columns=[column])

        else:

            raise ValueError(
                f"Unsupported transformation: {action}"
            )

    return df
