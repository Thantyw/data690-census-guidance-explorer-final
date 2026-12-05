// Source: Thantyw/data_viz_guidance, visualization_type Markdown guides.
// Revision: eac4028b1fee215554cdd27c2be35fcf08297ab6.
const visualizationGuidance = {
  'bar-chart': {
    use: `
<p>Use a bar chart when the primary analytical goal is to compare values across discrete categories. Bar charts are particularly useful when readers need to identify differences in magnitude, rankings, or patterns across categories.</p>
<p>Horizontal bar charts are useful when category labels are long because they provide additional space for readable labels.</p>
<p>Consider another visualization when the number of categories makes a bar chart difficult to read or when the analytical objective is better communicated through another visual form.</p>
<p>A <strong>lollipop chart</strong> may be useful when comparing many categories because it can reduce visual weight while preserving a common quantitative scale.</p>
<p>A <strong>stacked bar chart</strong> may be appropriate when the objective is to compare category totals together with subgroup composition.</p>
<p>A <strong>table</strong> may be preferable when readers primarily need exact numerical values.</p>
<p>A <strong>slope diagram</strong> may be more appropriate when the analytical question focuses on changes between two time points across several groups.</p>
`,
    checks: `
<p>In addition to the guidance below, follow the repository's related guidance for axes, color, grids, sources, titles, typography, accessibility, and comparing data and values where applicable.</p>
<h4>Essential</h4>
<ul>
<li>Start bars at zero. Bar length or height encodes magnitude, so a truncated baseline can exaggerate perceived differences.</li>
<li>Place related quantities next to one another or in logical groups when doing so supports the primary analytical comparison.</li>
<li>If categories that would normally be displayed have been omitted, clearly disclose the omission or exclusion.</li>
<li>Use labels that read from left to right. When category labels are long, consider horizontal bars to improve readability.</li>
<li>Use consistent bar widths.</li>
<li>Use an analytically meaningful category order.</li>
<li>Clearly identify the measure and units.</li>
<li>When ACS estimates are displayed, consider the published margins of error and other relevant uncertainty before interpreting small differences.</li>
<li>Preserve missing, suppressed, or unavailable values rather than converting them to zero.</li>
</ul>
<h4>Avoid</h4>
<ul>
<li>Do not eliminate the visual separation between discrete categories; otherwise, the bar chart may resemble a histogram.</li>
<li>Do not use three-dimensional graphics because they can distort perceived bar dimensions and make comparisons more difficult.</li>
<li>Do not truncate the quantitative baseline.</li>
<li>Do not use unnecessary colors that do not communicate additional information.</li>
<li>Do not imply statistical significance from small differences between survey estimates without appropriate statistical analysis.</li>
<li>Do not describe an ACS five-year estimate as representing only the final year of the five-year period.</li>
</ul>
<details class="guidance-disclosure"><summary>Additional recommendations</summary>
<h4>Recommended</h4>
<ul>
<li>Use visual components purposefully to support readability, interpretation, transparency, and reduction of unnecessary visual elements.</li>
<li>Provide labels sufficient to clearly identify the categories represented.</li>
<li>Sort bars in an analytically meaningful order that supports the chart's primary purpose. If there is no natural analytical order, sorting by value may improve comparison.</li>
<li>Use consistent scales when presenting comparable small-multiple charts.</li>
<li>Maintain sufficient bar thickness and spacing for readability.</li>
<li>Use additional color only when it supports the analytical purpose of the chart.</li>
<li>Consider using one color for all bars unless meaningful emphasis or categorical distinction is required.</li>
<li>Limit the number of bars when possible; too many categories can make individual comparisons difficult.</li>
<li>Consider horizontal bars when additional space is needed for category labels.</li>
<li>Provide a meaningful text description or accessible data alternative.</li>
<li>Document the data source, reference period, geography, universe, measure, and units.</li>
</ul>
<h4>Not Recommended</h4>
<ul>
<li>Avoid colors that do not communicate meaningful information or emphasis.</li>
<li>Avoid displaying so many categories that individual comparisons become difficult to interpret.</li>
<li>Avoid category ordering that obscures the primary analytical comparison.</li>
<li>Avoid relying only on color to communicate differences.</li>
<li>Avoid presenting rounded survey estimates as exact values without considering relevant uncertainty.</li>
</ul>
</details>
<details class="guidance-disclosure"><summary>Publication quality checklist</summary>
<ul>
<li>The bar chart is appropriate for the analytical question.</li>
<li>Bars begin at zero.</li>
<li>Categories are ordered in an analytically meaningful way.</li>
<li>Labels clearly identify categories and units.</li>
<li>Bar widths and spacing are consistent.</li>
<li>Omitted categories are documented where applicable.</li>
<li>Color is used purposefully and is not the only means of communicating information.</li>
<li>The visualization does not use 3D effects.</li>
<li>Relevant accessibility guidance has been followed.</li>
<li>The Census dataset, table, universe, geography, reference period, measure, and units are documented.</li>
<li>Missing, suppressed, or unavailable values are handled appropriately.</li>
<li>Published margins of error and interpretation limitations are addressed where applicable.</li>
<li>An accessible data alternative or meaningful text description accompanies the example.</li>
<li>The versioned source-data snapshot is documented.</li>
<li>Python and R implementations have been executed and verified.</li>
<li>Cross-language results have been reviewed for analytical consistency.</li>
<li>Generated output has been inspected before publication.</li>
<li>Reproducibility and adaptation instructions are current.</li>
<li>Related component guidance has been reviewed.</li>
</ul>
</details>
`
  },
  'stacked-bar-chart': {
    use: `
<p>Use a stacked bar chart when the analytical objective is to compare categories while also showing how subgroups contribute to each category.</p>
<p>Use a <strong>100% stacked bar chart</strong> when:</p>
<ul>
<li>each category represents a meaningful whole;</li>
<li>the subgroup components are mutually interpretable parts of that whole;</li>
<li>proportional composition is more important than total magnitude; and</li>
<li>the number of subgroups remains small enough for clear interpretation.</li>
</ul>
<p>If one subgroup is the primary analytical focus, consider placing that subgroup closest to the baseline so differences across categories are easier to compare.</p>
<p>A <strong>regular bar chart</strong> or grouped bar chart may be preferable when accurate comparison of individual subgroup values is more important than part-to-whole composition.</p>
<p>A <strong>table</strong> may be preferable when readers primarily need exact numerical values for multiple categories and subgroups.</p>
<p>Consider another visualization or coordinated views when the number of subgroups makes the stacked display difficult to interpret.</p>
<details class="guidance-disclosure"><summary>Choosing between alternatives</summary>
<div class="table-scroll" role="region" aria-label="Visualization alternatives" tabindex="0"><table>
<caption class="sr-only">Visualization alternatives</caption><thead>
<tr>
<th scope="col">Analytical Goal</th>
<th scope="col">Alternative Visualization</th>
<th scope="col">Why It May Be Preferable</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Compare individual category values</th>
<td>Bar Chart</td>
<td>Provides a common baseline for precise magnitude comparison.</td>
</tr>
<tr>
<th scope="row">Compare individual subgroup values across categories</th>
<td>Grouped Bar Chart</td>
<td>Places comparable values on a common baseline instead of stacking them.</td>
</tr>
<tr>
<th scope="row">Compare proportional composition across categories</th>
<td>100% Stacked Bar Chart</td>
<td>Standardizes each category to 100%, emphasizing relative composition.</td>
</tr>
<tr>
<th scope="row">Present exact category and subgroup values</th>
<td>Table</td>
<td>Allows readers to inspect precise numerical values directly.</td>
</tr>
</tbody>
</table>
</div>
</details>
`,
    checks: `
<p>In addition to the guidance below, follow the repository's related guidance for axes, color, grids, legends, sources, titles, typography, accessibility, and comparing data and values where applicable.</p>
<h4>Essential</h4>
<ul>
<li>Start stacked bars at zero because bar and segment lengths communicate magnitude.</li>
<li>Clearly identify the categories, subgroup components, measure, and units.</li>
<li>Ensure that subgroup definitions are mutually interpretable within the intended composition.</li>
<li>For a 100% stacked bar chart, verify that subgroup components sum, or approximately sum because of rounding, to 100%.</li>
<li>Maintain the same subgroup order across all bars.</li>
<li>Use a legend or direct labels so readers can identify each subgroup.</li>
<li>If one subgroup is the analytical focus, consider placing it closest to the baseline.</li>
<li>Preserve natural category order when categories are ordinal.</li>
<li>Maintain appropriate spacing between bars.</li>
<li>Preserve missing, suppressed, invalid, or unavailable values rather than converting them to zero.</li>
<li>When displaying ACS estimates, consider Census-published statistical uncertainty even when uncertainty is not visually encoded.</li>
</ul>
<h4>Avoid</h4>
<ul>
<li>Do not truncate the baseline.</li>
<li>Do not change subgroup order from one category to another.</li>
<li>Avoid excessive numbers of subgroups that make segments difficult to identify and compare.</li>
<li>Do not use a stacked bar chart when precise comparison of several subgroup values is the primary analytical objective.</li>
<li>Do not imply that visually similar segment sizes establish statistical equivalence.</li>
<li>Do not interpret small differences between ACS estimates as statistically significant without appropriate analysis.</li>
<li>Do not describe an ACS five-year estimate as representing only the final year of the five-year period.</li>
<li>Do not use color as the only means of identifying subgroup meaning.</li>
</ul>
<details class="guidance-disclosure"><summary>Additional recommendations</summary>
<h4>Recommended</h4>
<ul>
<li>Use analytical reasoning to determine subgroup ordering.</li>
<li>Place a subgroup of primary interest closest to the baseline when doing so supports comparison.</li>
<li>Use a qualitative color scheme when subgroups do not have an inherent order.</li>
<li>Use a sequential color scheme when subgroups have a meaningful order and the encoding supports interpretation.</li>
<li>Keep subgroup ordering consistent across categories.</li>
<li>Use direct labels when they improve interpretation and reduce dependence on a legend.</li>
<li>Limit the number of subgroups to preserve readability.</li>
<li>Use accessible contrast and ensure subgroup distinctions remain understandable without relying solely on color.</li>
<li>Provide a meaningful text description or accessible data alternative.</li>
<li>Document the source, table, reference period, universe, geography, component definitions, and units.</li>
</ul>
<h4>Not Recommended</h4>
<ul>
<li>Avoid ordering subgroups alphabetically by default unless alphabetical order serves the analytical purpose.</li>
<li>Avoid excessive decorative elements that compete with the composition.</li>
<li>Avoid using more subgroups than readers can reasonably distinguish.</li>
<li>Avoid inconsistent color or subgroup encoding across comparable charts.</li>
<li>Avoid treating rounded percentages as mathematically exact when small rounding differences occur.</li>
</ul>
</details>
<details class="guidance-disclosure"><summary>Publication quality checklist</summary>
<ul>
<li>A stacked bar chart is appropriate for the analytical question.</li>
<li>A 100% stacked bar chart is used only when components represent a meaningful whole.</li>
<li>Bars begin at zero.</li>
<li>Categories and subgroup components are clearly defined.</li>
<li>Components sum, or approximately sum because of rounding, to 100%.</li>
<li>Subgroup order is consistent across categories.</li>
<li>The number of subgroups remains interpretable.</li>
<li>The subgroup of greatest analytical importance is positioned appropriately.</li>
<li>A legend or direct labels identify all subgroups.</li>
<li>Missing, suppressed, or unavailable values are handled appropriately.</li>
<li>Color is used purposefully and is not the only means of communicating subgroup meaning.</li>
<li>The Census dataset, table, universe, geography, reference period, components, and units are documented.</li>
<li>Census-published uncertainty has been considered even when it is not visually encoded.</li>
<li>Statistical significance is not inferred from the chart alone.</li>
<li>A meaningful text description or accessible data alternative accompanies the example.</li>
<li>The versioned source-data snapshot is documented.</li>
<li>Python and R implementations have been executed and verified.</li>
<li>Cross-language results have been reviewed for analytical consistency.</li>
<li>Generated output has been inspected before publication.</li>
<li>Reproducibility and adaptation instructions are current.</li>
<li>Related component guidance has been reviewed.</li>
</ul>
</details>
`
  },
  'table': {
    use: `
<p>Tables are especially well suited when:</p>
<ul>
<li>users need precise numerical values rather than estimates derived visually from a chart;</li>
<li>the data contain many categories, detailed subgroups, or multiple levels of classification;</li>
<li>the goal is to report data transparently even when patterns are not easily visualized;</li>
<li>users require supporting statistical information, such as standard errors, margins of error, or confidence intervals;</li>
<li>the information needs to support exact look-ups or comparisons;</li>
<li>an accessible data alternative is needed for a visualization; or</li>
<li>the data need to support downstream use or additional analysis.</li>
</ul>
<p>Much of the guidance for table construction—including formatting, ordering, indentation, labeling, statistical symbols, and accessibility—comes from Census Bureau table and editorial guidance.</p>
<p>A visualization may be preferable when the primary objective is to communicate patterns, trends, rankings, or relationships quickly rather than provide exact values.</p>
<p>A table and visualization may also be used together when readers need both visual interpretation and precise numerical information.</p>
<details class="guidance-disclosure"><summary>Choosing between alternatives</summary>
<div class="table-scroll" role="region" aria-label="Visualization alternatives" tabindex="0"><table>
<caption class="sr-only">Visualization alternatives</caption><thead>
<tr>
<th scope="col">Analytical Goal</th>
<th scope="col">Alternative</th>
<th scope="col">Why It May Be Preferable</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Compare category magnitudes visually</th>
<td>Bar Chart</td>
<td>Makes magnitude differences easier to identify quickly.</td>
</tr>
<tr>
<th scope="row">Compare many category values visually</th>
<td>Dot Plot or Lollipop Chart</td>
<td>Reduces visual weight while supporting categorical comparison.</td>
</tr>
<tr>
<th scope="row">Compare subgroup composition</th>
<td>Stacked Bar Chart</td>
<td>Makes part-to-whole relationships visually apparent.</td>
</tr>
<tr>
<th scope="row">Compare change between two periods</th>
<td>Slope Diagram</td>
<td>Emphasizes direction and magnitude of change.</td>
</tr>
<tr>
<th scope="row">Provide exact values and statistical uncertainty</th>
<td>Table</td>
<td>Allows readers to retrieve precise estimates and uncertainty measures directly.</td>
</tr>
</tbody>
</table>
</div>
</details>
`,
    checks: `
<p>In addition to the guidance below, follow the repository's related guidance for sources, typography, accessibility, color, and comparing data and values where applicable.</p>
<h4>Essential</h4>
<ul>
<li>Present data with minimal visual clutter in a clean, structured format.</li>
<li>Use clear row and column headings that accurately identify the information presented.</li>
<li>Order rows and columns in a meaningful sequence, such as alphabetical, chronological, geographic, or analytical order.</li>
<li>Clearly identify units and measurement definitions.</li>
<li>Use consistent rounding and decimal precision for comparable values.</li>
<li>Keep uncertainty measures associated clearly with their corresponding estimates.</li>
<li>Include notes, footnotes, and sources when necessary to document definitions, statistical caveats, or exclusions.</li>
<li>Preserve missing, suppressed, invalid, or unavailable values rather than converting them to zero.</li>
<li>Use Census Bureau standard symbols where applicable.</li>
<li>Define symbols and abbreviations when their meaning may not be clear.</li>
<li>Maintain a logical reading order and accessible relationship between row headers, column headers, and data cells.</li>
<li>Do not rely on color alone to communicate meaning.</li>
</ul>
<h4>Census Standard Symbols</h4>
<p>When using Census Bureau data, apply applicable standard symbols consistently and define them in the table note when necessary.</p>
<div class="table-scroll" role="region" aria-label="Census standard symbols" tabindex="0"><table>
<caption class="sr-only">Census standard symbols</caption><thead>
<tr>
<th scope="col">Standard Symbol</th>
<th scope="col">Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">X</th>
<td>Not applicable.</td>
</tr>
<tr>
<th scope="row">N</th>
<td>Not available.</td>
</tr>
<tr>
<th scope="row">B</th>
<td>Base too small to meet statistical standards for reliability of derived figure.</td>
</tr>
<tr>
<th scope="row">D</th>
<td>Data withheld to avoid disclosure.</td>
</tr>
<tr>
<th scope="row">S</th>
<td>Estimate withheld because the estimate did not meet publication standards.</td>
</tr>
<tr>
<th scope="row">Z</th>
<td>Represents or rounds to zero.</td>
</tr>
<tr>
<th scope="row">*</th>
<td>Denotes statistical significance.</td>
</tr>
<tr>
<th scope="row">±</th>
<td>Denotes margin of error.</td>
</tr>
</tbody>
</table>
</div><p>Do not add unnecessary punctuation around standard symbols.</p>
<p>An estimate that truly equals zero should be displayed as a numeric zero at the table's selected precision. Use <code>Z</code> only when the applicable Census guidance requires distinguishing a value that rounds to zero from an actual zero.</p>
<h4>Avoid</h4>
<ul>
<li>Avoid overly complex layouts, including unnecessary nested headers or excessive hierarchical row levels.</li>
<li>Avoid inconsistent formatting across comparable values.</li>
<li>Avoid mixing percentages, counts, fractions, or other units without clearly identifying them.</li>
<li>Avoid structural misalignment across related tables.</li>
<li>Avoid presenting so many columns or categories that relationships become difficult to follow.</li>
<li>Do not separate an uncertainty measure from the estimate it qualifies.</li>
<li>Do not treat missing or suppressed data as zero.</li>
<li>Do not use decorative formatting that competes with the data.</li>
<li>Do not use color as the only indicator of status, category, or statistical meaning.</li>
</ul>
<details class="guidance-disclosure"><summary>Additional recommendations</summary>
<h4>Recommended</h4>
<ul>
<li>Use tables when precision matters and exact values must be available for comparison, citation, accessibility, or additional analysis.</li>
<li>Group related categories logically.</li>
<li>Keep notes, definitions, statistical qualifications, and source information close to the table.</li>
<li>Use meaningful row ordering that supports the analytical purpose.</li>
<li>Provide machine-readable data when appropriate.</li>
<li>Use semantic HTML when publishing tables on the web.</li>
<li>Use <code>&lt;caption&gt;</code> to provide an accessible table title or description.</li>
<li>Use <code>&lt;th scope="col"&gt;</code> for column headers.</li>
<li>Use <code>&lt;th scope="row"&gt;</code> for row headers when appropriate.</li>
<li>Keep the HTML structure as simple as the data allow.</li>
<li>Test the table at the intended display size and with relevant accessibility tools.</li>
</ul>
<h4>Not Recommended</h4>
<ul>
<li>Do not split related categories across multiple tables when one clear table would better support comparison.</li>
<li>Do not combine unrelated metrics without clear grouping.</li>
<li>Do not create unnecessary merged cells or complicated header hierarchies.</li>
<li>Do not publish image-only tables when the underlying values can be provided as accessible text or HTML.</li>
<li>Do not use visual styling as a substitute for semantic table structure.</li>
</ul>
</details>
<details class="guidance-disclosure"><summary>Publication quality checklist</summary>
<ul>
<li>A table is appropriate for the analytical question.</li>
<li>Row and column headings clearly describe the information presented.</li>
<li>Rows and columns are arranged in a meaningful order.</li>
<li>Units and measurement definitions are documented.</li>
<li>Decimal precision and rounding are consistent.</li>
<li>Estimates and margins of error remain correctly associated.</li>
<li>Census Bureau standard symbols are used correctly where applicable.</li>
<li>Symbols and abbreviations are defined when necessary.</li>
<li>Missing, suppressed, or unavailable values are represented appropriately.</li>
<li>Statistical significance, margins of error, or other uncertainty are documented where applicable.</li>
<li>Notes, qualifications, and source information are included where necessary.</li>
<li>The table has a logical and accessible reading structure.</li>
<li>Semantic HTML uses appropriate captions and scoped headers.</li>
<li>Meaning does not depend on color alone.</li>
<li>Machine-readable output is provided where appropriate.</li>
<li>The Census dataset, table, universe, geography, reference period, measure, and units are documented.</li>
<li>The versioned source-data snapshot is documented.</li>
<li>Python and R implementations have been executed and verified.</li>
<li>Cross-language outputs have been compared for analytical consistency.</li>
<li>Generated CSV and HTML outputs have been inspected before publication.</li>
<li>Reproducibility and adaptation instructions are current.</li>
<li>Related accessibility and typography guidance has been reviewed.</li>
</ul>
</details>
`
  },
  'dot-plot': {
    use: `
<p>Use a <strong>Wilkinson dot plot</strong> when the analytical objective is to show the distribution of individual observations. It can be useful for relatively small datasets where displaying individual observations provides meaningful information about frequency, clustering, gaps, or unusual values.</p>
<p>Use a <strong>Cleveland dot plot</strong> when the analytical objective is to compare quantitative values across discrete categories. Cleveland dot plots can be particularly useful when multiple categories need to be compared and a bar chart would create unnecessary visual weight.</p>
<p>Consider another visualization when the number of observations creates excessive overlap or when another visual encoding better supports the analytical task.</p>
<p>A <strong>histogram</strong> may be preferable when the dataset contains many observations and the primary objective is to understand the overall shape of a distribution rather than individual observations.</p>
<p>A <strong>bar chart</strong> may be preferable when category magnitude should receive stronger visual emphasis or when the audience is more familiar with bar-based comparisons.</p>
<p>A <strong>lollipop chart</strong> may be useful when comparing categorical values and a stem connecting each value to a baseline improves interpretation.</p>
<p>A <strong>table</strong> may be preferable when readers primarily need exact numerical values.</p>
`,
    checks: `
<p>In addition to the guidance below, follow the repository's related guidance for axes, color, grids, sources, titles, typography, accessibility, and comparing data and values where applicable.</p>
<h4>Essential</h4>
<ul>
<li>Clearly identify what each dot represents.</li>
<li>Distinguish between a distributional Wilkinson dot plot and a categorical Cleveland dot plot.</li>
<li>Use a consistent quantitative scale so readers can accurately compare dot positions.</li>
<li>For categorical comparisons, order categories in a way that supports the analytical objective.</li>
<li>Ensure dots are large enough to remain visible without obscuring nearby observations, values, or uncertainty information.</li>
<li>Clearly identify the measure and units.</li>
<li>Use labels and axis information sufficient for readers to interpret values correctly.</li>
<li>When ACS estimates are displayed, consider Census-published margins of error and other relevant uncertainty before interpreting differences.</li>
<li>Preserve missing, suppressed, or unavailable values rather than converting them to zero.</li>
<li>When individual observations overlap in a distributional dot plot, use a consistent method for representing frequency or density.</li>
</ul>
<h4>Avoid</h4>
<ul>
<li>Do not use so many observations that individual dots become indistinguishable or the display becomes excessively cluttered.</li>
<li>Do not use dot size in a way that unintentionally implies an additional quantitative measure.</li>
<li>Do not use unnecessary colors that do not communicate meaningful groups or emphasis.</li>
<li>Do not use inconsistent scales when multiple dot plots are intended to be compared.</li>
<li>Do not imply statistical significance from error-bar overlap or non-overlap alone.</li>
<li>Do not describe an ACS five-year estimate as representing only the final year of the five-year period.</li>
</ul>
<details class="guidance-disclosure"><summary>Additional recommendations</summary>
<h4>Recommended</h4>
<ul>
<li>Sort categories in an analytically meaningful order when using a Cleveland dot plot.</li>
<li>If there is no natural ordering, consider sorting categories by value to facilitate comparison.</li>
<li>Use direct labels when they improve interpretation and reduce dependence on a legend.</li>
<li>Keep visual elements simple so dot position remains the primary quantitative encoding.</li>
<li>Use color selectively to identify meaningful groups or emphasize analytically important observations.</li>
<li>Maintain sufficient spacing between category labels, dots, error bars, and annotations.</li>
<li>Use consistent scales when presenting multiple comparable dot plots.</li>
<li>Provide a meaningful text description or accessible data alternative.</li>
<li>Document the data source, reference period, geography, universe, measure, and units.</li>
</ul>
<h4>Not Recommended</h4>
<ul>
<li>Avoid decorative elements that compete with the dots or make values harder to compare.</li>
<li>Avoid using more colors than necessary to communicate the analytical purpose.</li>
<li>Avoid using a Wilkinson dot plot when the number of observations makes individual dots impossible to interpret.</li>
<li>Avoid category ordering that obscures the primary analytical comparison.</li>
<li>Avoid presenting rounded survey estimates as exact values without considering relevant uncertainty.</li>
<li>Avoid relying only on color to communicate meaningful distinctions.</li>
</ul>
</details>
<details class="guidance-disclosure"><summary>Publication quality checklist</summary>
<ul>
<li>The selected dot plot type is appropriate for the analytical question.</li>
<li>It is clear whether dots represent individual observations or categorical values.</li>
<li>Axes, scales, units, and categories are clearly identified.</li>
<li>Categories are ordered meaningfully when applicable.</li>
<li>Dots remain visible and interpretable without excessive overlap.</li>
<li>Dot size does not unintentionally encode another quantitative measure.</li>
<li>Color is used purposefully and is not the only means of communicating information.</li>
<li>Comparable dot plots use consistent scales.</li>
<li>The Census dataset, table, universe, geography, reference period, measure, and units are documented.</li>
<li>Missing, suppressed, or unavailable values are handled appropriately.</li>
<li>Census-published margins of error and interpretation limitations are addressed where applicable.</li>
<li>Error-bar overlap or non-overlap is not presented as a statistical significance test.</li>
<li>A meaningful text description or accessible data alternative accompanies the example.</li>
<li>The versioned source-data snapshot is documented.</li>
<li>Python and R implementations have been executed and verified.</li>
<li>Cross-language results have been reviewed for analytical consistency.</li>
<li>Generated output has been inspected before publication.</li>
<li>Reproducibility and adaptation instructions are current.</li>
<li>Related component guidance has been reviewed.</li>
</ul>
</details>
`
  },
  'slope-diagram': {
    use: `
<p>Use a slope diagram when the primary analytical objective is to compare levels and changes across exactly two comparable points or periods for multiple categorical groups.</p>
<p>Slope diagrams are particularly useful when readers need to identify:</p>
<ul>
<li>which categories increased or decreased;</li>
<li>differences in starting and ending values;</li>
<li>differences in the magnitude of change;</li>
<li>changes in relative position or rank; and</li>
<li>categories that experienced little or no change.</li>
</ul>
<p>A slope diagram may also be appropriate when only two comparable observations are available or when the start and end points of a longer series are sufficient for the intended analytical message.</p>
<p>Use a <strong>line chart</strong> when trends across three or more points are important or when variation between the selected endpoints could materially affect interpretation.</p>
<p>Use a <strong>bar chart</strong> when the primary objective is to compare categories within a single period.</p>
<p>Use a <strong>dot plot</strong> when values need to be compared without emphasizing change between two endpoints.</p>
<p>Use a <strong>table</strong> when readers primarily need exact values.</p>
<details class="guidance-disclosure"><summary>Choosing between alternatives</summary>
<div class="table-scroll" role="region" aria-label="Visualization alternatives" tabindex="0"><table>
<caption class="sr-only">Visualization alternatives</caption><thead>
<tr>
<th scope="col">Analytical Goal</th>
<th scope="col">Alternative Visualization</th>
<th scope="col">Why It May Be Preferable</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Compare change between exactly two comparable periods</th>
<td>Slope Diagram</td>
<td>Emphasizes direction, magnitude, and relative position across categories.</td>
</tr>
<tr>
<th scope="row">Show trends across three or more periods</th>
<td>Line Chart</td>
<td>Shows intermediate variation and the progression of change.</td>
</tr>
<tr>
<th scope="row">Compare category values within one period</th>
<td>Bar Chart</td>
<td>Provides a common baseline for straightforward magnitude comparison.</td>
</tr>
<tr>
<th scope="row">Compare category values without emphasizing change</th>
<td>Dot Plot</td>
<td>Emphasizes quantitative position without connecting endpoints.</td>
</tr>
<tr>
<th scope="row">Present exact values</th>
<td>Table</td>
<td>Allows readers to retrieve and compare precise values directly.</td>
</tr>
</tbody>
</table>
</div>
</details>
`,
    checks: `
<p>In addition to the guidance below, follow the repository's related guidance for axes, color, grids, sources, titles, typography, accessibility, and comparing data and values where applicable.</p>
<h4>Essential</h4>
<ul>
<li>Clearly identify both comparison points or periods.</li>
<li>Directly label lines or endpoints in static slope diagrams.</li>
<li>Ensure each line connects values for the same categorical group.</li>
<li>Use consistent units, universes, definitions, and geographic scope across both comparison periods.</li>
<li>Use the same quantitative scale for both endpoints.</li>
<li>Use consistent scales when multiple slope diagrams or small multiples are intended to be compared.</li>
<li>Verify that the selected periods are analytically comparable.</li>
<li>Clearly identify whether reported change is expressed in percentage points, percentages, or another unit.</li>
<li>Preserve missing, suppressed, invalid, or unavailable values rather than converting them to zero.</li>
<li>Consider Census-published statistical uncertainty before interpreting observed changes.</li>
</ul>
<h4>Avoid</h4>
<ul>
<li>Do not use a slope diagram when trends across three or more points are central to the analytical question.</li>
<li>Do not reduce a longer time series to two endpoints when important intermediate variation would materially change the interpretation.</li>
<li>Avoid using slope diagrams when relative change is the primary analytical objective unless the relative-change measure is explicitly designed and explained.</li>
<li>Avoid displaying so many lines that categories become difficult to identify.</li>
<li>Avoid inconsistent scales across comparable slope diagrams.</li>
<li>Do not imply statistical significance from the direction or steepness of a slope alone.</li>
<li>Do not describe ACS five-year periods as if they were individual annual observations.</li>
<li>Do not rely only on color to distinguish categories.</li>
</ul>
<details class="guidance-disclosure"><summary>Additional recommendations</summary>
<h4>Recommended</h4>
<ul>
<li>Limit the number of lines in a static slope diagram so labels and relationships remain interpretable.</li>
<li>Directly label endpoints or lines to reduce dependence on a legend.</li>
<li>Maintain adequate spacing between labels and connecting lines.</li>
<li>Use visual emphasis selectively when a particular category or change is central to the analytical message.</li>
<li>Report endpoint values when doing so improves interpretation.</li>
<li>Report the magnitude of change in the correct unit, such as percentage points.</li>
<li>When statistical testing has been performed, use appropriate indicators to communicate statistically supported differences.</li>
<li>Provide an accessible table or downloadable data alternative containing both endpoint values.</li>
<li>Document the data source, table, periods, universe, geography, measure, and units.</li>
</ul>
<h4>Not Recommended</h4>
<ul>
<li>Avoid decorative elements that compete with connecting lines or labels.</li>
<li>Avoid excessive line crossings that make individual categories difficult to follow.</li>
<li>Avoid implying causation from an observed endpoint change.</li>
<li>Avoid interpreting small changes as meaningful without considering statistical uncertainty.</li>
<li>Avoid using different scales across comparable panels.</li>
</ul>
</details>
<details class="guidance-disclosure"><summary>Publication quality checklist</summary>
<ul>
<li>A slope diagram is appropriate for comparing exactly two selected points or periods.</li>
<li>Both comparison periods are clearly identified using their complete reference periods.</li>
<li>ACS multi-year estimates are not described as individual annual observations.</li>
<li>Period overlap has been checked and documented where relevant.</li>
<li>The values, units, universes, and definitions are comparable across both periods.</li>
<li>The same categories or geographies are correctly matched across both datasets.</li>
<li>All lines or endpoints in the static slope diagram are clearly identified.</li>
<li>The number of lines remains interpretable.</li>
<li>Labels and lines do not overlap excessively.</li>
<li>Comparable panels or small multiples use consistent scales.</li>
<li>Absolute versus relative change has been considered.</li>
<li>Percentage-point change is distinguished from percent change.</li>
<li>Intermediate trends are not implied by the connecting lines.</li>
<li>Census-published uncertainty has been considered.</li>
<li>Statistical significance is not inferred from slope direction or steepness alone.</li>
<li>Color is not the only means of identifying categories.</li>
<li>Missing, suppressed, or unavailable values are handled appropriately.</li>
<li>A meaningful text description or accessible data alternative accompanies the example.</li>
<li>Both versioned source-data snapshots are documented.</li>
<li>Python and R implementations have been executed and verified.</li>
<li>Cross-language results have been reviewed for analytical consistency.</li>
<li>Generated output has been inspected before publication.</li>
<li>Reproducibility and adaptation instructions are current.</li>
<li>Related component guidance has been reviewed.</li>
</ul>
</details>
`
  },
  'lollipop-chart': {
    use: `
<p>Use a lollipop chart when the primary analytical objective is to compare quantitative values across discrete categories while reducing the visual weight associated with traditional bars.</p>
<p>Lollipop charts can be particularly useful when:</p>
<ul>
<li>many categorical values need to be compared;</li>
<li>a bar chart would appear visually dense;</li>
<li>the analytical objective is to emphasize differences or rankings among values; or</li>
<li>maintaining a visual connection between each value and a common baseline supports interpretation.</li>
</ul>
<p>A <strong>bar chart</strong> may be preferable when the number of categories is manageable and traditional bars provide a clearer or more familiar magnitude comparison.</p>
<p>A <strong>dot plot</strong> may be preferable when position along a common scale is sufficient and stems connecting values to the baseline are unnecessary.</p>
<p>A <strong>table</strong> may be preferable when readers primarily need exact numerical values.</p>
<p>Consider another visualization when the number of categories, labels, or overlapping values makes individual lollipops difficult to interpret.</p>
`,
    checks: `
<p>In addition to the guidance below, follow the repository's related guidance for axes, color, grids, sources, titles, typography, accessibility, and comparing data and values where applicable.</p>
<h4>Essential</h4>
<ul>
<li>Start lollipop stems at zero because stem length communicates magnitude relative to the baseline.</li>
<li>Clearly identify the categories, measure, and units.</li>
<li>Use a consistent marker size unless marker size intentionally represents another variable and that encoding is clearly documented.</li>
<li>Maintain visible spacing between discrete categories.</li>
<li>Order categories in a way that supports the primary analytical comparison.</li>
<li>If categories that would normally be displayed have been omitted, clearly disclose the omission or exclusion.</li>
<li>Use labels that read naturally. When category labels are long, consider horizontal lollipops to improve readability.</li>
<li>Preserve missing, suppressed, or unavailable values rather than converting them to zero.</li>
<li>When displaying ACS estimates, consider the Census-published margins of error and other relevant uncertainty even when uncertainty is not visually encoded.</li>
</ul>
<h4>Avoid</h4>
<ul>
<li>Do not truncate the baseline when stem length is being used to communicate magnitude.</li>
<li>Do not use marker sizes that obscure the represented value or unintentionally imply another quantitative measure.</li>
<li>Do not eliminate the visual separation between discrete categories.</li>
<li>Do not use unnecessary colors that do not communicate meaningful information or emphasis.</li>
<li>Do not use category ordering that makes important comparisons unnecessarily difficult.</li>
<li>Do not use inconsistent scales when multiple lollipop charts are intended to be compared.</li>
<li>Do not interpret small differences between ACS estimates as statistically significant without appropriate statistical analysis.</li>
<li>Do not describe an ACS five-year estimate as representing only the final year of the five-year period.</li>
</ul>
<details class="guidance-disclosure"><summary>Additional recommendations</summary>
<h4>Recommended</h4>
<ul>
<li>Use visual components purposefully to support readability, interpretation, and reduction of unnecessary visual elements.</li>
<li>Balance axis labels, data labels, tick marks, color, emphasis, and spacing.</li>
<li>Ensure category labels clearly identify the values represented.</li>
<li>Sort categories in an analytically meaningful way that supports the main purpose of the chart.</li>
<li>If there is no natural or ordinal category order, consider sorting categories by value.</li>
<li>Use deterministic handling of ties so repeated executions produce consistent ordering.</li>
<li>Use consistent scales when creating comparable small-multiple charts.</li>
<li>Use additional color only when it supports the analytical purpose.</li>
<li>Use direct labels when they improve interpretation.</li>
<li>Provide a meaningful text description or accessible data alternative.</li>
<li>Document the data source, reference period, geography, universe, measure, and units.</li>
</ul>
<h4>Not Recommended</h4>
<ul>
<li>Avoid decorative colors or visual effects that do not communicate meaningful information.</li>
<li>Avoid excessively large markers that interfere with interpretation.</li>
<li>Avoid inconsistent category ordering across comparable lollipop charts.</li>
<li>Avoid relying only on color to communicate distinctions.</li>
<li>Avoid presenting rounded survey estimates as exact values without considering relevant uncertainty.</li>
</ul>
</details>
<details class="guidance-disclosure"><summary>Publication quality checklist</summary>
<ul>
<li>A lollipop chart is appropriate for the analytical question.</li>
<li>Lollipop stems begin at zero.</li>
<li>Categories are ordered in an analytically meaningful way.</li>
<li>Tied values are handled consistently.</li>
<li>Category labels clearly identify the values represented.</li>
<li>Marker sizes do not interfere with interpretation.</li>
<li>Marker sizes are consistent unless size intentionally encodes another variable.</li>
<li>Adequate space separates individual lollipops.</li>
<li>Long category labels are presented in a readable orientation.</li>
<li>Comparable charts use consistent scales.</li>
<li>Omitted categories are documented where applicable.</li>
<li>Color is used purposefully and is not the only means of communicating information.</li>
<li>The Census dataset, table, universe, geography, reference period, measure, and units are documented.</li>
<li>Missing, suppressed, or unavailable values are handled appropriately.</li>
<li>Census-published uncertainty has been considered even when it is not visually encoded.</li>
<li>Statistical significance is not inferred from the chart alone.</li>
<li>A meaningful text description or accessible data alternative accompanies the example.</li>
<li>The versioned source-data snapshot is documented.</li>
<li>Python and R implementations have been executed and verified.</li>
<li>Cross-language results have been reviewed for analytical consistency.</li>
<li>Generated output has been inspected before publication.</li>
<li>Reproducibility and adaptation instructions are current.</li>
<li>Related component guidance has been reviewed.</li>
</ul>
</details>
`
  }
};
