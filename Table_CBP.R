# Reproducible CBP Table — Selected Business Measures by Geography, 2023
#
# Source:
#   U.S. Census Bureau, County Business Patterns (CBP), 2023.
#
# Scope:
#   NAICS2017 00 — Total for all sectors
#   LFO 001 — All legal forms
#   EMPSZES 001 — All establishment sizes
#   Geographies: Delaware, District of Columbia, Maryland,
#                Pennsylvania, and Virginia
#
# Measures:
#   ESTAB   — establishments
#   EMP     — employment
#   PAYQTR1 — first-quarter payroll
#   PAYANN  — annual payroll
#
# Input:
#   ../data/CBP_2023_table_selected_states.csv
#
# Outputs:
#   ../assets/Table_CBP_2023_Business_Measures_R.csv
#   ../assets/Table_CBP_2023_Business_Measures_R.html
#
# The CSV preserves the original Census payroll units ($1,000).
# The HTML table displays payroll in nominal billions of dollars.
#
# This script uses the validated analytical snapshot. It does not call
# the Census API.


# ---------------------------------------------------------------------
# Repository paths
# ---------------------------------------------------------------------

args <- commandArgs(trailingOnly = FALSE)
file_arg <- grep("^--file=", args, value = TRUE)

if (length(file_arg) > 0) {
  script_path <- normalizePath(
    sub("^--file=", "", file_arg[1])
  )
  here <- dirname(script_path)
} else {
  here <- getwd()
}

data_path <- file.path(
  here,
  "..",
  "data",
  "CBP_2023_table_selected_states.csv"
)

out_dir <- file.path(
  here,
  "..",
  "assets"
)

csv_out <- file.path(
  out_dir,
  "Table_CBP_2023_Business_Measures_R.csv"
)

html_out <- file.path(
  out_dir,
  "Table_CBP_2023_Business_Measures_R.html"
)


# ---------------------------------------------------------------------
# Expected analytical scope
# ---------------------------------------------------------------------

expected_states <- c(
  "10",
  "11",
  "24",
  "42",
  "51"
)

expected_geographies <- c(
  "Delaware",
  "District of Columbia",
  "Maryland",
  "Pennsylvania",
  "Virginia"
)


# ---------------------------------------------------------------------
# Read validated analytical snapshot
# ---------------------------------------------------------------------

df <- read.csv(
  data_path,
  stringsAsFactors = FALSE,
  check.names = FALSE,
  colClasses = c(
    state = "character"
  )
)


# ---------------------------------------------------------------------
# Validate required fields
# ---------------------------------------------------------------------

required <- c(
  "state",
  "Geography",
  "ESTAB",
  "EMP",
  "PAYQTR1",
  "PAYANN"
)

missing <- setdiff(
  required,
  names(df)
)

if (length(missing) > 0) {
  stop(
    paste(
      "Missing required columns:",
      paste(missing, collapse = ", ")
    )
  )
}


# ---------------------------------------------------------------------
# Standardize data types
# ---------------------------------------------------------------------

df$state <- sprintf(
  "%02d",
  as.integer(df$state)
)

numeric_columns <- c(
  "ESTAB",
  "EMP",
  "PAYQTR1",
  "PAYANN"
)

for (column in numeric_columns) {
  df[[column]] <- as.numeric(
    df[[column]]
  )
}


# ---------------------------------------------------------------------
# Validate analytical scope
# ---------------------------------------------------------------------

if (nrow(df) != 5) {
  stop(
    "Expected exactly five geography records."
  )
}

if (!setequal(
  df$state,
  expected_states
)) {
  stop(
    "Unexpected geography coverage."
  )
}

if (!setequal(
  df$Geography,
  expected_geographies
)) {
  stop(
    "Unexpected geography names."
  )
}

if (anyDuplicated(df$state) > 0) {
  stop(
    "Duplicate state records detected."
  )
}

if (anyDuplicated(df$Geography) > 0) {
  stop(
    "Duplicate geography names detected."
  )
}

for (column in numeric_columns) {

  if (any(is.na(df[[column]]))) {
    stop(
      paste(
        column,
        "contains missing values."
      )
    )
  }

  if (any(df[[column]] < 0)) {
    stop(
      paste(
        column,
        "contains negative values."
      )
    )
  }
}


# ---------------------------------------------------------------------
# Preserve deterministic geography order
# ---------------------------------------------------------------------

df$Geography <- factor(
  df$Geography,
  levels = expected_geographies
)

df <- df[
  order(df$Geography),
]

df$Geography <- as.character(
  df$Geography
)


# ---------------------------------------------------------------------
# Create machine-readable output
#
# PAYQTR1 and PAYANN remain in the original Census source units:
# thousands of dollars ($1,000).
# ---------------------------------------------------------------------

machine <- df[
  c(
    "state",
    "Geography",
    "ESTAB",
    "EMP",
    "PAYQTR1",
    "PAYANN"
  )
]


# ---------------------------------------------------------------------
# Formatting functions for human-readable HTML
# ---------------------------------------------------------------------

format_integer <- function(x) {
  format(
    x,
    big.mark = ",",
    scientific = FALSE,
    trim = TRUE
  )
}

format_billions <- function(x) {
  paste0(
    "$",
    format(
      round(
        x / 1000000,
        1
      ),
      nsmall = 1,
      big.mark = ",",
      scientific = FALSE,
      trim = TRUE
    ),
    "B"
  )
}

escape_html <- function(x) {
  x <- gsub("&", "&amp;", x, fixed = TRUE)
  x <- gsub("<", "&lt;", x, fixed = TRUE)
  x <- gsub(">", "&gt;", x, fixed = TRUE)
  x <- gsub('"', "&quot;", x, fixed = TRUE)
  x <- gsub("'", "&#39;", x, fixed = TRUE)

  x
}


# ---------------------------------------------------------------------
# Build accessible semantic HTML rows
# ---------------------------------------------------------------------

rows <- vapply(
  seq_len(nrow(df)),
  function(i) {

    geography <- escape_html(
      df$Geography[i]
    )

    paste0(
      "<tr>",
      "<th scope=\"row\">",
      geography,
      "</th>",
      "<td>",
      format_integer(df$ESTAB[i]),
      "</td>",
      "<td>",
      format_integer(df$EMP[i]),
      "</td>",
      "<td>",
      format_billions(df$PAYQTR1[i]),
      "</td>",
      "<td>",
      format_billions(df$PAYANN[i]),
      "</td>",
      "</tr>"
    )
  },
  character(1)
)

table_rows <- paste(
  rows,
  collapse = "\n"
)


# ---------------------------------------------------------------------
# Create accessible HTML document
# ---------------------------------------------------------------------

page <- paste0(
'<!doctype html>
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
    body {
      font-family: Arial, sans-serif;
      max-width: 1050px;
      margin: 2rem auto;
      padding: 0 1rem;
      color: #111;
      line-height: 1.5;
    }

    h1 {
      margin-bottom: 0.25rem;
    }

    .subtitle {
      margin-top: 0;
    }

    .table-wrapper {
      overflow-x: auto;
    }

    table {
      border-collapse: collapse;
      width: 100%;
      margin-top: 1.25rem;
    }

    caption {
      text-align: left;
      font-weight: bold;
      margin-bottom: 0.5rem;
    }

    th,
    td {
      padding: 0.7rem 0.8rem;
      border-bottom: 1px solid #bbb;
    }

    thead th {
      border-top: 2px solid #222;
      border-bottom: 2px solid #222;
      text-align: right;
    }

    thead th:first-child {
      text-align: left;
    }

    tbody th {
      text-align: left;
      font-weight: normal;
    }

    td {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }

    .note {
      font-size: 0.95rem;
      margin-top: 1rem;
    }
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
',
  table_rows,
'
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
</html>'
)


# ---------------------------------------------------------------------
# Save outputs
# ---------------------------------------------------------------------

dir.create(
  out_dir,
  recursive = TRUE,
  showWarnings = FALSE
)

write.csv(
  machine,
  csv_out,
  row.names = FALSE,
  na = ""
)

writeLines(
  page,
  html_out,
  useBytes = TRUE
)


# ---------------------------------------------------------------------
# Execution confirmation
# ---------------------------------------------------------------------

print(
  machine,
  row.names = FALSE
)

cat(
  "\nSaved CSV:",
  csv_out,
  "\n"
)

cat(
  "Saved HTML:",
  html_out,
  "\n"
)

cat(
  "\nPASS: R CSV and accessible HTML created.\n"
)