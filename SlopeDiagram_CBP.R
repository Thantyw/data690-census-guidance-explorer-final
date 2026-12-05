# Reproducible CBP Slope Diagram — Annual Payroll by Selected Geography,
# 2018–2023
#
# Source:
#   U.S. Census Bureau, County Business Patterns (CBP), 2018 and 2023.
#
# Scope:
#   Total for all sectors
#   All legal forms
#   All establishment sizes
#   Geographies: Delaware, District of Columbia, Maryland,
#                Pennsylvania, and Virginia
#
# Measure:
#   PAYANN — annual payroll.
#
# Comparison:
#   2018 and 2023 annual payroll values.
#
# Important:
#   Annual payroll is reported in nominal dollars.
#   Values are not adjusted for inflation.
#
# Input:
#   ../data/CBP_2018_2023_annual_payroll_selected_states.csv
#
# Output:
#   ../assets/SlopeDiagram_CBP_2018_2023_AnnualPayroll_R.png
#
# This script uses the validated analytical snapshot. It does not call
# the Census API.


suppressPackageStartupMessages({
  library(ggplot2)
})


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
  "CBP_2018_2023_annual_payroll_selected_states.csv"
)

out_path <- file.path(
  here,
  "..",
  "assets",
  "SlopeDiagram_CBP_2018_2023_AnnualPayroll_R.png"
)


# ---------------------------------------------------------------------
# Expected analytical scope
# ---------------------------------------------------------------------

expected_geographies <- c(
  "Delaware",
  "District of Columbia",
  "Maryland",
  "Pennsylvania",
  "Virginia"
)

expected_states <- c(
  "10",
  "11",
  "24",
  "42",
  "51"
)

colors <- c(
  "Delaware" = "#1f77b4",
  "District of Columbia" = "#ff7f0e",
  "Maryland" = "#2ca02c",
  "Pennsylvania" = "#d62728",
  "Virginia" = "#9467bd"
)


# ---------------------------------------------------------------------
# Read validated analytical snapshot
# ---------------------------------------------------------------------

df <- read.csv(
  data_path,
  colClasses = c(
    STATE = "character"
  ),
  check.names = FALSE
)


# ---------------------------------------------------------------------
# Validate required fields
# ---------------------------------------------------------------------

required <- c(
  "STATE",
  "NAME",
  "PAYANN_2018",
  "PAYANN_2023"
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

df$STATE <- sprintf(
  "%02d",
  as.integer(df$STATE)
)

df$PAYANN_2018 <- as.numeric(
  df$PAYANN_2018
)

df$PAYANN_2023 <- as.numeric(
  df$PAYANN_2023
)


# ---------------------------------------------------------------------
# Validate analytical scope
# ---------------------------------------------------------------------

if (nrow(df) != 5) {
  stop(
    "Expected exactly five geography records."
  )
}

if (!setequal(
  df$STATE,
  expected_states
)) {
  stop(
    "Unexpected geography coverage."
  )
}

if (!setequal(
  df$NAME,
  expected_geographies
)) {
  stop(
    "Unexpected geography names."
  )
}

if (anyDuplicated(df$STATE) > 0) {
  stop(
    "Duplicate state records detected."
  )
}

if (anyDuplicated(df$NAME) > 0) {
  stop(
    "Duplicate geography names detected."
  )
}

if (
  any(is.na(df$PAYANN_2018)) ||
  any(is.na(df$PAYANN_2023))
) {
  stop(
    "Annual payroll contains missing values."
  )
}

if (
  any(df$PAYANN_2018 < 0) ||
  any(df$PAYANN_2023 < 0)
) {
  stop(
    "Annual payroll contains negative values."
  )
}


# ---------------------------------------------------------------------
# Preserve deterministic geography order
# ---------------------------------------------------------------------

df$NAME <- factor(
  df$NAME,
  levels = expected_geographies
)

df <- df[
  order(df$NAME),
]


# ---------------------------------------------------------------------
# Prepare visualization data
#
# Census CBP PAYANN values are reported in thousands of dollars.
# Dividing by 1,000,000 converts the published $1,000 units to
# billions of dollars:
#
#   PAYANN * $1,000 / $1,000,000,000
#     = PAYANN / 1,000,000
# ---------------------------------------------------------------------

long <- rbind(
  data.frame(
    NAME = df$NAME,
    YEAR = 2018,
    PAYROLL_B = df$PAYANN_2018 / 1e6
  ),
  data.frame(
    NAME = df$NAME,
    YEAR = 2023,
    PAYROLL_B = df$PAYANN_2023 / 1e6
  )
)

long$NAME <- factor(
  long$NAME,
  levels = expected_geographies
)


# ---------------------------------------------------------------------
# Calculate nominal payroll changes
# ---------------------------------------------------------------------

change_billions <- (
  df$PAYANN_2023 -
  df$PAYANN_2018
) / 1e6

names(change_billions) <- as.character(
  df$NAME
)

legend_labels <- setNames(
  sprintf(
    "%s (+$%.1fB)",
    expected_geographies,
    change_billions[expected_geographies]
  ),
  expected_geographies
)


# ---------------------------------------------------------------------
# Create visualization
# ---------------------------------------------------------------------

p <- ggplot(
  long,
  aes(
    x = YEAR,
    y = PAYROLL_B,
    group = NAME,
    color = NAME
  )
) +
  geom_line(
    linewidth = 0.9
  ) +
  geom_point(
    size = 3.2
  ) +
  scale_color_manual(
    values = colors,
    breaks = expected_geographies,
    labels = legend_labels,
    name = NULL
  ) +
  scale_x_continuous(
    breaks = c(
      2018,
      2023
    ),
    labels = c(
      "2018",
      "2023"
    ),
    limits = c(
      2017.75,
      2023.25
    )
  ) +
  scale_y_continuous(
    limits = c(
      0,
      400
    ),
    breaks = seq(
      0,
      400,
      50
    ),
    expand = expansion(
      mult = c(
        0,
        0.02
      )
    )
  ) +
  labs(
    title = "Annual Payroll by Selected Geography, 2018–2023",
    subtitle = paste(
      "County Business Patterns •",
      "Total for all sectors •",
      "Nominal dollars"
    ),
    x = NULL,
    y = "Annual payroll ($ billions, nominal)",
    caption = paste(
      "Source: U.S. Census Bureau, County Business Patterns (CBP),",
      "2018 and 2023.\n",
      "Note: Annual payroll is shown in nominal dollars;",
      "values are not adjusted for inflation."
    )
  ) +
  theme_minimal(
    base_size = 13
  ) +
  theme(
    plot.title = element_text(
      size = 18,
      face = "bold"
    ),
    plot.subtitle = element_text(
      size = 14
    ),
    axis.title.y = element_text(
      size = 14
    ),
    panel.grid.major.x = element_blank(),
    panel.grid.minor = element_blank(),
    panel.grid.major.y = element_line(
      color = "grey85",
      linewidth = 0.4
    ),
    legend.position = "right",
    legend.text = element_text(
      size = 11
    ),
    plot.caption = element_text(
      hjust = 0,
      size = 9.5,
      margin = margin(
        t = 18
      )
    ),
    plot.margin = margin(
      15,
      20,
      15,
      15
    )
  )


# ---------------------------------------------------------------------
# Save output
# ---------------------------------------------------------------------

dir.create(
  dirname(out_path),
  recursive = TRUE,
  showWarnings = FALSE
)

ggsave(
  out_path,
  p,
  width = 12.8,
  height = 7.2,
  dpi = 300
)


# ---------------------------------------------------------------------
# Execution confirmation
# ---------------------------------------------------------------------

cat(
  "Saved:",
  out_path,
  "\n"
)

validation_output <- data.frame(
  STATE = df$STATE,
  NAME = as.character(df$NAME),
  PAYANN_2018 = df$PAYANN_2018,
  PAYANN_2023 = df$PAYANN_2023,
  CHANGE_BILLIONS = change_billions[
    as.character(df$NAME)
  ]
)

print(
  validation_output,
  row.names = FALSE
)