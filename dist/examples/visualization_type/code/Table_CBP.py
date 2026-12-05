"""
Reproducible CBP Table — Selected Business Measures by Geography, 2023

Source:
  U.S. Census Bureau, County Business Patterns (CBP), 2023.

Scope:
  NAICS2017 00 — Total for all sectors
  LFO 001 — All legal forms
  EMPSZES 001 — All establishment sizes
  Geographies: Delaware, District of Columbia, Maryland,
               Pennsylvania, and Virginia

Measures:
  ESTAB   — establishments
  EMP     — employment
  PAYQTR1 — first-quarter payroll
  PAYANN  — annual payroll

Input:
  ../data/CBP_2023_table_selected_states.csv

Outputs:
  ../assets/Table_CBP_2023_Business_Measures.csv
  ../assets/Table_CBP_2023_Business_Measures.html

The CSV preserves the original Census payroll units ($1,000).
The HTML table displays payroll in nominal billions of dollars.

This script uses the validated analytical snapshot. It does not call
the Census API.
"""

from pathlib import Path
import html

import pandas as pd


# ---------------------------------------------------------------------
# Repository paths
# ---------------------------------------------------------------------

HERE = Path(__file__).resolve().parent

DATA = (
    HERE.parent
    / "data"
    / "CBP_2023_table_selected_states.csv"
)

OUT = HERE.parent / "assets"

CSV_OUT = (
    OUT
    / "Table_CBP_2023_Business_Measures.csv"
)

HTML_OUT = (
    OUT
    / "Table_CBP_2023_Business_Measures.html"
)


# ---------------------------------------------------------------------
# Expected analytical scope
# ---------------------------------------------------------------------

EXPECTED_STATES = {
    "10",
    "11",
    "24",
    "42",
    "51",
}

EXPECTED_GEOGRAPHIES = {
    "Delaware",
    "District of Columbia",
    "Maryland",
    "Pennsylvania",
    "Virginia",
}

EXPECTED_ORDER = [
    "Delaware",
    "District of Columbia",
    "Maryland",
    "Pennsylvania",
    "Virginia",
]


# ---------------------------------------------------------------------
# Read validated analytical snapshot
# ---------------------------------------------------------------------

df = pd.read_csv(
    DATA,
    dtype={
        "state": "string",
    },
)


# ---------------------------------------------------------------------
# Validate required fields
# ---------------------------------------------------------------------

required = {
    "state",
    "Geography",
    "ESTAB",
    "EMP",
    "PAYQTR1",
    "PAYANN",
}

missing = required - set(df.columns)

if missing:
    raise ValueError(
        f"Missing required columns: {sorted(missing)}"
    )


# ---------------------------------------------------------------------
# Standardize data types
# ---------------------------------------------------------------------

df["state"] = df["state"].str.zfill(2)

numeric_columns = [
    "ESTAB",
    "EMP",
    "PAYQTR1",
    "PAYANN",
]

for column in numeric_columns:
    df[column] = pd.to_numeric(
        df[column],
        errors="raise",
    )


# ---------------------------------------------------------------------
# Validate analytical scope
# ---------------------------------------------------------------------

if len(df) != 5:
    raise ValueError(
        "Expected exactly five geography records."
    )

if set(df["state"]) != EXPECTED_STATES:
    raise ValueError(
        "Unexpected geography coverage."
    )

if set(df["Geography"]) != EXPECTED_GEOGRAPHIES:
    raise ValueError(
        "Unexpected geography names."
    )

if df["state"].duplicated().any():
    raise ValueError(
        "Duplicate state records detected."
    )

if df["Geography"].duplicated().any():
    raise ValueError(
        "Duplicate geography names detected."
    )

for column in numeric_columns:

    if df[column].isna().any():
        raise ValueError(
            f"{column} contains missing values."
        )

    if (df[column] < 0).any():
        raise ValueError(
            f"{column} contains negative values."
        )


# ---------------------------------------------------------------------
# Preserve deterministic geography order
# ---------------------------------------------------------------------

df["Geography"] = pd.Categorical(
    df["Geography"],
    categories=EXPECTED_ORDER,
    ordered=True,
)

df = (
    df
    .sort_values("Geography")
    .reset_index(drop=True)
)


# ---------------------------------------------------------------------
# Create machine-readable output
#
# PAYQTR1 and PAYANN remain in the original Census source units:
# thousands of dollars ($1,000).
# ---------------------------------------------------------------------

machine = df[
    [
        "state",
        "Geography",
        "ESTAB",
        "EMP",
        "PAYQTR1",
        "PAYANN",
    ]
].copy()

machine["Geography"] = machine[
    "Geography"
].astype("string")


# ---------------------------------------------------------------------
# Create human-readable display values
#
# CBP payroll variables are reported in thousands of dollars.
#
# Dividing by 1,000,000 converts the published $1,000 units
# to billions of dollars.
# ---------------------------------------------------------------------

display = df.copy()

display["Establishments"] = display[
    "ESTAB"
].map(
    lambda value: f"{value:,.0f}"
)

display["Employment"] = display[
    "EMP"
].map(
    lambda value: f"{value:,.0f}"
)

display["Q1 payroll"] = display[
    "PAYQTR1"
].map(
    lambda value: f"${value / 1_000_000:,.1f}B"
)

display["Annual payroll"] = display[
    "PAYANN"
].map(
    lambda value: f"${value / 1_000_000:,.1f}B"
)


# ---------------------------------------------------------------------
# Build accessible semantic HTML rows
# ---------------------------------------------------------------------

rows = []

for _, row in display.iterrows():

    geography = html.escape(
        str(row["Geography"])
    )

    rows.append(
        f"""
        <tr>
          <th scope="row">{geography}</th>
          <td>{row["Establishments"]}</td>
          <td>{row["Employment"]}</td>
          <td>{row["Q1 payroll"]}</td>
          <td>{row["Annual payroll"]}</td>
        </tr>
        """.strip()
    )

table_rows = "\n".join(rows)


# ---------------------------------------------------------------------
# Create accessible HTML document
# ---------------------------------------------------------------------

page = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1"
  >

  <title>
    Selected County Business Patterns Measures by Geography, 2023
  </title>

  <style>
    body {{
      font-family: Arial, sans-serif;
      max-width: 1050px;
      margin: 2rem auto;
      padding: 0 1rem;
      color: #111;
      line-height: 1.5;
    }}

    h1 {{
      margin-bottom: 0.25rem;
    }}

    .subtitle {{
      margin-top: 0;
    }}

    .table-wrapper {{
      overflow-x: auto;
    }}

    table {{
      border-collapse: collapse;
      width: 100%;
      margin-top: 1.25rem;
    }}

    caption {{
      text-align: left;
      font-weight: bold;
      margin-bottom: 0.5rem;
    }}

    th,
    td {{
      padding: 0.7rem 0.8rem;
      border-bottom: 1px solid #bbb;
    }}

    thead th {{
      border-top: 2px solid #222;
      border-bottom: 2px solid #222;
      text-align: right;
    }}

    thead th:first-child {{
      text-align: left;
    }}

    tbody th {{
      text-align: left;
      font-weight: normal;
    }}

    td {{
      text-align: right;
      font-variant-numeric: tabular-nums;
    }}

    .note {{
      font-size: 0.95rem;
      margin-top: 1rem;
    }}
  </style>
</head>

<body>

  <h1>
    Selected County Business Patterns Measures by Geography, 2023
  </h1>

  <p class="subtitle">
    County Business Patterns • Total for all sectors
  </p>

  <div class="table-wrapper">
    <table>
      <caption>
        Selected business measures for five jurisdictions
      </caption>

      <thead>
        <tr>
          <th scope="col">Geography</th>
          <th scope="col">Establishments</th>
          <th scope="col">Employment</th>
          <th scope="col">Q1 payroll</th>
          <th scope="col">Annual payroll</th>
        </tr>
      </thead>

      <tbody>
        {table_rows}
      </tbody>
    </table>
  </div>

  <p class="note">
    <strong>Note:</strong>
    Payroll is displayed in nominal billions of dollars.
    Source data store PAYQTR1 and PAYANN in thousands of dollars;
    the downloadable CSV preserves those original source units.
    Values are not adjusted for inflation.
  </p>

  <p class="note">
    <strong>Source:</strong>
    U.S. Census Bureau, County Business Patterns (CBP), 2023.
    NAICS2017 00 (Total for all sectors);
    LFO 001;
    EMPSZES 001.
  </p>

</body>
</html>
"""


# ---------------------------------------------------------------------
# Save outputs
# ---------------------------------------------------------------------

OUT.mkdir(
    parents=True,
    exist_ok=True,
)

machine.to_csv(
    CSV_OUT,
    index=False,
)

HTML_OUT.write_text(
    page,
    encoding="utf-8",
)


# ---------------------------------------------------------------------
# Execution confirmation
# ---------------------------------------------------------------------

print(
    machine.to_string(
        index=False
    )
)

print(
    f"\nSaved CSV: {CSV_OUT}"
)

print(
    f"Saved HTML: {HTML_OUT}"
)

print(
    "\nPASS: Python CSV and accessible HTML created."
)