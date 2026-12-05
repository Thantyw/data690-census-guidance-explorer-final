const fork = 'https://github.com/Thantyw/data_viz_guidance';
const revision = 'eac4028b1fee215554cdd27c2be35fcf08297ab6';
const sourceBase = fork + '/blob/' + revision + '/';
const cbpSourceBase = fork + '/blob/d5e11f8fa01a1865e32430a803aa035d3eb6fc73/';

const tags = [
  'Comparison', 'Distribution', 'Part-to-whole', 'Change over time', 'Exact values',
  'Scales', 'Accessibility', 'Uncertainty'
];

const guides = [
  {
    id: 'bar-chart', title: 'Bar Chart', kind: 'Chart', icon: 'bars', tags: ['Comparison', 'Uncertainty'],
    path: 'visualization_type/BarChart.md',
    summary: 'Compare magnitudes across discrete categories with a common baseline.',
    related: [['axes', 'Choose a zero baseline and label the scale.'], ['stacked-bar-chart', 'Compare subgroup composition within each category.'], ['table', 'Provide exact values and margins of error.']]
  },
  {
    id: 'stacked-bar-chart', title: 'Stacked Bar Chart', kind: 'Chart', icon: 'stacked', tags: ['Comparison', 'Part-to-whole'],
    path: 'visualization_type/StackedBarChart.md',
    summary: 'Show how subgroups contribute to each category total.',
    related: [['axes', 'Set the percent scale and its endpoints.'], ['comparing-data', 'Make subgroup and category comparisons consistent.'], ['table', 'Show exact subgroup shares.']]
  },
  {
    id: 'table', title: 'Tables', kind: 'Chart', icon: 'table', tags: ['Comparison', 'Distribution', 'Exact values', 'Accessibility', 'Uncertainty'],
    path: 'visualization_type/Table.md',
    summary: 'Present exact values, detailed categories, and uncertainty for lookup.',
    related: [['typography', 'Make headings, notes, and values easier to scan.'], ['comparing-data', 'Use consistent units across categories.'], ['bar-chart', 'Pair exact values with a visual comparison.']]
  },
  {
    id: 'dot-plot', title: 'Dot Plot Chart', kind: 'Chart', icon: 'dots', tags: ['Comparison', 'Distribution', 'Uncertainty'],
    path: 'visualization_type/DotPlotChart.md',
    summary: 'Compare values or show a distribution using the position of dots.',
    related: [['axes', 'Choose the scale on which to position dots.'], ['lollipop-chart', 'Add a stem when a shared reference helps.'], ['table', 'Give readers access to the underlying values.']]
  },
  {
    id: 'slope-diagram', title: 'Slope Diagram', kind: 'Chart', icon: 'slope', tags: ['Comparison', 'Change over time'],
    path: 'visualization_type/SlopeDiagram.md',
    summary: 'Compare levels and changes between two endpoints across groups.',
    related: [['comparing-data', 'Check that both endpoints use comparable definitions.'], ['axes', 'Align the endpoint scales.'], ['typography', 'Keep endpoint labels readable as lines cross.']]
  },
  {
    id: 'lollipop-chart', title: 'Lollipop Charts', kind: 'Chart', icon: 'lollipop', tags: ['Comparison'],
    path: 'visualization_type/LollipopCharts.md',
    summary: 'Compare categorical values with a dot and a stem from a common reference.',
    related: [['dot-plot', 'Use aligned points without stems when position alone is enough.'], ['bar-chart', 'Compare magnitudes through solid bar lengths.'], ['axes', 'Define the shared reference and scale.']]
  },
  {
    id: 'axes', title: 'Axes', kind: 'Component', icon: 'axes', tags: ['Scales', 'Comparison', 'Accessibility'],
    path: 'component/Axes.md',
    summary: 'Define scales, ticks, units, and reference points readers use to interpret marks.',
    use: 'Use this component when designing a quantitative reference for bars, dots, or points and when comparing charts.',
    checks: ['Identify the measure and unit and keep tick labels legible.', 'Use comparable scales for panels that readers are meant to compare.', 'Use a zero baseline when length encodes magnitude. Make scale choices clear.'],
    related: [['dual-axes', 'Review the special cases for a secondary axis.'], ['bar-chart', 'Apply the baseline and tick guidance to bars.'], ['comparing-data', 'Keep scales aligned across comparisons.']]
  },
  {
    id: 'dual-axes', title: 'Axes – Dual or Double-Y', kind: 'Component', icon: 'axes', tags: ['Scales', 'Comparison'],
    path: 'component/AxesDual.md',
    summary: 'Review when a secondary vertical scale is justified and when to use aligned panels.',
    use: 'The draft highlights equivalent units for a single series and the specialized Pareto chart as cases to consider. For unrelated measures, use separate aligned panels.',
    checks: ['Label both scales and their units when showing an equivalent conversion.', 'Use a fixed, meaningful relationship between scales.', 'Check whether independently chosen ranges could imply a misleading relationship.'],
    related: [['axes', 'Start with the general scale and labeling guidance.'], ['comparing-data', 'Use aligned displays for unrelated measures.']]
  },
  {
    id: 'comparing-data', title: 'Comparing Data and Values', kind: 'Component', icon: 'dots', tags: ['Comparison', 'Scales'],
    path: 'component/ComparingData.md',
    summary: 'Align scales and conventions across charts, panels, and time points.',
    use: 'Apply these principles when readers must compare groups, related graphics, or values in small multiples.',
    checks: ['Align units, scales, and category order where direct comparison is intended.', 'Use consistent encodings and keep comparable panels close together.', 'Make changes in population, definitions, or reporting periods visible.'],
    related: [['axes', 'Set a consistent quantitative scale.'], ['slope-diagram', 'Apply comparable definitions across two endpoints.'], ['stacked-bar-chart', 'Keep segments and category order consistent.']]
  },
  {
    id: 'typography', title: 'Typography', kind: 'Component', icon: 'type', tags: ['Accessibility', 'Exact values'],
    path: 'component/Typography.md',
    summary: 'Establish a readable hierarchy for titles, labels, values, and source notes.',
    use: 'Use a predictable type hierarchy across charts and tables so readers can distinguish the main message, data, and supporting information.',
    checks: ['Use legible type, clear size differences, and sufficient contrast.', 'Keep labels readable at narrow widths and at browser zoom.', 'Use consistent formatting for comparable numbers, labels, and notes.'],
    related: [['table', 'Set a clear hierarchy for values, headings, and notes.'], ['axes', 'Improve the readability of ticks and units.'], ['slope-diagram', 'Keep direct labels clear near endpoints.']]
  }
];

const examples = [
  {
    id: 'bar', guide: 'bar-chart', title: 'Uninsured share by jurisdiction', file: 'BarChart', image: 'BarChart1',
    kind: 'Horizontal bar chart',
    summary: 'Compares the percentage without health insurance coverage across five jurisdictions. Error bars show the published 90% margins of error.',
    alt: 'Horizontal bars show uninsured shares from 3.6% in the District of Columbia to 6.9% in Virginia. Values and margins of error appear in the data table.',
    note: 'Treat differences as descriptive unless a statistical comparison has been performed.'
  },
  {
    id: 'stacked', guide: 'stacked-bar-chart', title: 'Health insurance coverage composition', file: 'StackedBarChart', image: 'StackedBarChart1',
    kind: '100% stacked bar chart',
    summary: 'Compares insured and uninsured shares within each jurisdiction. Each bar represents 100% of the civilian noninstitutionalized population for that jurisdiction.',
    alt: 'Five 100% stacked bars show insured shares between 93.1% and 96.4%. Exact insured and uninsured shares appear in the data table.',
    note: 'The chart shows composition. The table includes the published margins of error for the uninsured estimates.'
  },
  {
    id: 'dot', guide: 'dot-plot', title: 'Uninsured share and uncertainty', file: 'DotPlotChart', image: 'DotPlotChart1',
    kind: 'Dot plot',
    summary: 'Uses a dot for each jurisdiction’s uninsured estimate and a horizontal interval for the published 90% margin of error.',
    alt: 'The District of Columbia has the lowest estimate, 3.6%, and Virginia the highest, 6.9%. Delaware and Maryland are both at 6.3%, with a wider interval for Delaware.',
    note: 'The intervals describe sampling uncertainty for individual estimates. A statistical test is needed to support claims about differences.'
  },
  {
    id: 'slope', guide: 'slope-diagram', title: 'Change in uninsured share across two periods', file: 'SlopeDiagram', image: 'SlopeDiagram1',
    kind: 'Slope diagram', years: [2019, 2024],
    summary: 'Compares the uninsured share in the 2015–2019 and 2020–2024 ACS five-year estimates for five jurisdictions.',
    alt: 'Virginia’s estimate falls from 8.6% to 6.9%, while Delaware’s rises from 5.7% to 6.3%. All five changes appear in the data table.',
    note: 'These are descriptive changes in percentage points. The chart does not show margins of error or report tests of statistical significance.'
  },
  {
    id: 'lollipop', guide: 'lollipop-chart', title: 'Uninsured share with a shared baseline', file: 'LollipopChart', image: 'LollipopChart1',
    kind: 'Lollipop chart',
    summary: 'A stem connects zero to each jurisdiction’s estimated uninsured share, with a dot marking the value.',
    alt: 'Five lollipops show uninsured estimates from 3.6% in the District of Columbia to 6.9% in Virginia. Delaware and Maryland both show 6.3%.',
    note: 'The chart displays point estimates. The supporting table gives the published 90% margins of error.'
  },
  {
    id: 'table', guide: 'table', title: 'Uninsured estimates and margins of error', file: 'Table',
    kind: 'Data table',
    summary: 'Displays the exact uninsured estimate and its published 90% margin of error for each jurisdiction.',
    note: 'Both scripts produce a standalone HTML table and a CSV file.'
  },
  {
    id: 'cbp-bar', guide: 'bar-chart', title: '2023 employment by jurisdiction',
    file: 'BarChart_CBP', image: 'BarChart_CBP_2023_Employment', kind: 'Employment bar chart', dataset: 'cbp',
    years: [2023], dataFile: 'CBP_2023_validated.csv', rPackages: ['ggplot2', 'scales'],
    summary: 'Compares the number of employees across five jurisdictions for all covered sectors and establishment sizes.',
    alt: 'Pennsylvania has the highest employment at 5,713,846, followed by Virginia and Maryland. Delaware has the lowest count at 457,635.',
    note: 'Employment is measured during the pay period that includes March 12, 2023.',
    table: {
      headers: ['Jurisdiction', 'Employees'],
      rows: [
        ['Pennsylvania', '5,713,846'],
        ['Virginia', '3,581,650'],
        ['Maryland', '2,468,367'],
        ['District of Columbia', '558,653'],
        ['Delaware', '457,635']
      ]
    }
  },
  {
    id: 'cbp-slope', guide: 'slope-diagram', title: 'Annual payroll change from 2018 to 2023',
    file: 'SlopeDiagram_CBP', image: 'SlopeDiagram_CBP_2018_2023_AnnualPayroll', kind: 'Payroll slope diagram', dataset: 'cbp',
    years: [2018, 2023], dataFile: 'CBP_2018_2023_annual_payroll_selected_states.csv', rPackages: ['ggplot2'],
    summary: 'Compares annual payroll at two reference years for five jurisdictions.',
    alt: 'Annual payroll is higher in 2023 for all five jurisdictions. Pennsylvania has the largest nominal increase, from $282.6 billion to $363.9 billion.',
    note: 'Payroll is shown in nominal dollars. Changes represent 2023 payroll minus 2018 payroll.',
    table: {
      headers: ['Jurisdiction', '2018 ($ billions)', '2023 ($ billions)', 'Change ($ billions)'],
      rows: [
        ['Delaware', '23.0', '33.2', '+10.2'],
        ['District of Columbia', '43.5', '56.8', '+13.3'],
        ['Maryland', '131.9', '168.1', '+36.2'],
        ['Pennsylvania', '282.6', '363.9', '+81.3'],
        ['Virginia', '188.6', '251.0', '+62.4']
      ]
    }
  },
  {
    id: 'cbp-table', guide: 'table', title: '2023 business measures by jurisdiction',
    file: 'Table_CBP', output: 'Table_CBP_2023_Business_Measures', kind: 'Business measures table', dataset: 'cbp',
    years: [2023], dataFile: 'CBP_2023_table_selected_states.csv',
    summary: 'Presents establishments, employment, first-quarter payroll, and annual payroll for five jurisdictions.',
    note: 'The HTML table rounds payroll to billions of dollars. The downloadable CSV preserves source values in thousands of dollars.',
    table: {
      headers: ['Jurisdiction', 'Establishments', 'Employees', 'Q1 payroll ($ billions)', 'Annual payroll ($ billions)'],
      rows: [
        ['Delaware', '29,706', '457,635', '9.0', '33.2'],
        ['District of Columbia', '23,801', '558,653', '14.9', '56.8'],
        ['Maryland', '142,967', '2,468,367', '42.6', '168.1'],
        ['Pennsylvania', '307,065', '5,713,846', '94.3', '363.9'],
        ['Virginia', '210,842', '3,581,650', '63.8', '251.0']
      ]
    }
  }
];

const s2701Rows = [
  ['District of Columbia', '96.4', '3.6', '0.3'],
  ['Pennsylvania', '94.4', '5.6', '0.1'],
  ['Delaware', '93.7', '6.3', '0.4'],
  ['Maryland', '93.7', '6.3', '0.1'],
  ['Virginia', '93.1', '6.9', '0.1']
];

const s2701ChangeRows = [
  ['Delaware', '5.7', '6.3', '+0.6'],
  ['District of Columbia', '3.7', '3.6', '−0.1'],
  ['Maryland', '6.1', '6.3', '+0.2'],
  ['Pennsylvania', '5.7', '5.6', '−0.1'],
  ['Virginia', '8.6', '6.9', '−1.7']
];
