# Census Guidance Explorer

DATA 690 Analytics Capstone · University of Maryland Global Campus  
Prepared by Thant Win for the Census Bureau capstone project team

Link -> [https://thantyw.github.io/data690-census-guidance-explorer-final/]

This static website brings together six visualization guides, four reusable design components, and nine reproducible examples using public Census data. It is a capstone project deliverable. The [Census Bureau data visualization standards draft](https://emolfino-census.github.io/data-design-standards/) provides the broader project context.

## Open the website

Clone this repository or download its ZIP and extract it. From the repository folder, start a local server:

```sh
python -m http.server --bind 127.0.0.1 --directory dist 8000
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in a browser. On Windows, use `py` in place of `python` if needed. The website requires no build step or JavaScript dependencies.

Use **Browse guidance** to read design guidance and publication checklists. Select **Code examples** to run or download an example, then choose **Python** or **R**.

## Reproducible examples

| Dataset | Examples | Download |
| --- | --- | --- |
| American Community Survey, subject table S2701 | Bar chart, 100% stacked bar chart, dot plot, slope diagram, lollipop chart, and data table | [ACS scripts and data](dist/examples/acs-s2701-examples.zip) |
| County Business Patterns | 2023 employment bar chart, 2018–2023 annual payroll slope diagram, and 2023 business measures table | [CBP scripts and data](dist/examples/cbp-examples.zip) |

Both ZIPs include run instructions and the source CSVs. The scripts use bundled snapshots and require no Census API key. The [CBP validation summary](dist/examples/cbp-validation-summary.csv) documents the checks from the capstone validation run.

## Source and version

This repository packages version 4 of Census Guidance Explorer for submission. The [visualization guidance Markdown](https://github.com/Thantyw/data_viz_guidance/tree/eac4028b1fee215554cdd27c2be35fcf08297ab6/visualization_type) and the [CBP example source files](https://github.com/Thantyw/data_viz_guidance/tree/d5e11f8fa01a1865e32430a803aa035d3eb6fc73/visualization_type) document the original capstone work.
