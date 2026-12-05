DATA 690 | Reproducible ACS S2701 examples

Data: U.S. Census Bureau, American Community Survey 5-Year Estimates,
Subject Table S2701, civilian noninstitutionalized population.
https://data.census.gov/table/ACSST5Y2024.S2701
https://data.census.gov/table/ACSST5Y2019.S2701

Unzip the archive and open its extracted folder in a terminal. Keep the
visualization_type/code and visualization_type/data folders together.

The six script names are BarChart, StackedBarChart, DotPlotChart,
SlopeDiagram, LollipopChart, and Table.

Python requires pandas. The five chart scripts also require matplotlib.
Install both with:
    python -m pip install pandas matplotlib

Run a Python example by adding .py to its script name:
    python visualization_type/code/BarChart.py

With base R installed, run any R example by adding .R to its script name:
    Rscript visualization_type/code/BarChart.R

The five chart scripts write PNG files in visualization_type/assets/.
The Table scripts write HTML and CSV in the same directory. All examples
use the included 2020–2024 CSV. The slope diagram also uses the included
2015–2019 CSV. No Census API key is needed.

Phase 2 source revision:
https://github.com/Thantyw/data_viz_guidance/tree/eac4028b1fee215554cdd27c2be35fcf08297ab6
