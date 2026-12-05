"""
Reproducible CBP Slope Diagram — Annual Payroll by Selected Geography,
2018–2023

Source:
  U.S. Census Bureau, County Business Patterns (CBP), 2018 and 2023.

Scope:
  Total for all sectors
  All legal forms
  All establishment sizes
  Geographies: Delaware, District of Columbia, Maryland,
               Pennsylvania, and Virginia

Measure:
  PAYANN — annual payroll.

Comparison:
  2018 and 2023 annual payroll values.

Important:
  Annual payroll is reported in nominal dollars.
  Values are not adjusted for inflation.

Input:
  ../data/CBP_2018_2023_annual_payroll_selected_states.csv

Output:
  ../assets/SlopeDiagram_CBP_2018_2023_AnnualPayroll.png

This script uses the validated analytical snapshot. It does not call
the Census API.
"""

from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd


# ---------------------------------------------------------------------
# Repository paths
# ---------------------------------------------------------------------

HERE = Path(__file__).resolve().parent

DATA = (
    HERE.parent
    / "data"
    / "CBP_2018_2023_annual_payroll_selected_states.csv"
)

OUT = (
    HERE.parent
    / "assets"
    / "SlopeDiagram_CBP_2018_2023_AnnualPayroll.png"
)


# ---------------------------------------------------------------------
# Expected analytical scope
# ---------------------------------------------------------------------

EXPECTED_GEOGRAPHIES = [
    "Delaware",
    "District of Columbia",
    "Maryland",
    "Pennsylvania",
    "Virginia",
]

EXPECTED_STATES = {"10", "11", "24", "42", "51"}

COLORS = {
    "Delaware": "#1f77b4",
    "District of Columbia": "#ff7f0e",
    "Maryland": "#2ca02c",
    "Pennsylvania": "#d62728",
    "Virginia": "#9467bd",
}


# ---------------------------------------------------------------------
# Read validated analytical snapshot
# ---------------------------------------------------------------------

df = pd.read_csv(
    DATA,
    dtype={
        "STATE": "string",
    },
)


# ---------------------------------------------------------------------
# Validate required fields
# ---------------------------------------------------------------------

required = {
    "STATE",
    "NAME",
    "PAYANN_2018",
    "PAYANN_2023",
}

missing = required - set(df.columns)

if missing:
    raise ValueError(
        f"Missing required columns: {sorted(missing)}"
    )


# ---------------------------------------------------------------------
# Standardize data types
# ---------------------------------------------------------------------

df["STATE"] = df["STATE"].str.zfill(2)

df["PAYANN_2018"] = pd.to_numeric(
    df["PAYANN_2018"],
    errors="raise",
)

df["PAYANN_2023"] = pd.to_numeric(
    df["PAYANN_2023"],
    errors="raise",
)


# ---------------------------------------------------------------------
# Validate analytical scope
# ---------------------------------------------------------------------

if len(df) != 5:
    raise ValueError(
        "Expected exactly five geography records."
    )

if set(df["STATE"]) != EXPECTED_STATES:
    raise ValueError(
        "Unexpected geography coverage."
    )

if set(df["NAME"]) != set(EXPECTED_GEOGRAPHIES):
    raise ValueError(
        "Unexpected geography names."
    )

if df["STATE"].duplicated().any():
    raise ValueError(
        "Duplicate state records detected."
    )

if df["NAME"].duplicated().any():
    raise ValueError(
        "Duplicate geography names detected."
    )

if (
    df["PAYANN_2018"].isna().any()
    or df["PAYANN_2023"].isna().any()
):
    raise ValueError(
        "Annual payroll contains missing values."
    )

if (
    (df["PAYANN_2018"] < 0).any()
    or (df["PAYANN_2023"] < 0).any()
):
    raise ValueError(
        "Annual payroll contains negative values."
    )


# ---------------------------------------------------------------------
# Preserve deterministic geography order
# ---------------------------------------------------------------------

df["NAME"] = pd.Categorical(
    df["NAME"],
    categories=EXPECTED_GEOGRAPHIES,
    ordered=True,
)

df = df.sort_values("NAME").copy()


# ---------------------------------------------------------------------
# Create visualization
#
# Census CBP PAYANN values are reported in thousands of dollars.
# Dividing by 1,000,000 converts the published $1,000 units to
# billions of dollars:
#
#     PAYANN * $1,000 / $1,000,000,000
#       = PAYANN / 1,000,000
# ---------------------------------------------------------------------

fig, ax = plt.subplots(
    figsize=(12.8, 7.2)
)

for name in EXPECTED_GEOGRAPHIES:

    row = df[df["NAME"] == name].iloc[0]

    payroll_2018 = row["PAYANN_2018"] / 1_000_000
    payroll_2023 = row["PAYANN_2023"] / 1_000_000

    change = payroll_2023 - payroll_2018

    ax.plot(
        [2018, 2023],
        [payroll_2018, payroll_2023],
        marker="o",
        markersize=8,
        linewidth=2,
        color=COLORS[name],
        label=f"{name} (+${change:.1f}B)",
    )


# ---------------------------------------------------------------------
# Titles and axes
# ---------------------------------------------------------------------

ax.set_title(
    "Annual Payroll by Selected Geography, 2018–2023\n"
    "County Business Patterns • Total for all sectors • Nominal dollars",
    fontsize=18,
    pad=12,
)

ax.set_ylabel(
    "Annual payroll ($ billions, nominal)",
    fontsize=14,
)

ax.set_xticks(
    [2018, 2023],
    ["2018", "2023"],
)

ax.set_ylim(
    0,
    400,
)


# ---------------------------------------------------------------------
# Presentation
# ---------------------------------------------------------------------

ax.grid(
    axis="y",
    alpha=0.25,
)

ax.set_axisbelow(True)

ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)

ax.legend(
    loc="upper left",
    bbox_to_anchor=(1.02, 1),
    frameon=True,
    fontsize=11,
)


# ---------------------------------------------------------------------
# Source and interpretation notes
# ---------------------------------------------------------------------

fig.text(
    0.02,
    0.035,
    "Source: U.S. Census Bureau, County Business Patterns (CBP), "
    "2018 and 2023.",
    ha="left",
    fontsize=10,
)

fig.text(
    0.02,
    0.012,
    "Note: Annual payroll is shown in nominal dollars; "
    "values are not adjusted for inflation.",
    ha="left",
    fontsize=10,
)


# ---------------------------------------------------------------------
# Save output
# ---------------------------------------------------------------------

fig.subplots_adjust(
    left=0.09,
    right=0.73,
    top=0.84,
    bottom=0.16,
)

OUT.parent.mkdir(
    parents=True,
    exist_ok=True,
)

fig.savefig(
    OUT,
    dpi=300,
    bbox_inches="tight",
)

plt.close(fig)


# ---------------------------------------------------------------------
# Execution confirmation
# ---------------------------------------------------------------------

print(f"Saved: {OUT}")

validation_output = df[
    [
        "STATE",
        "NAME",
        "PAYANN_2018",
        "PAYANN_2023",
    ]
].copy()

validation_output["CHANGE_BILLIONS"] = (
    validation_output["PAYANN_2023"]
    - validation_output["PAYANN_2018"]
) / 1_000_000

print(
    validation_output.to_string(
        index=False
    )
)