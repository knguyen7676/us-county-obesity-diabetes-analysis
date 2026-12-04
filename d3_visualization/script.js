
// Import D3.js version 7
import * as d3 from "https://esm.sh/d3@7";

// Load county health data from GitHub Pages
const data = await d3.csv(
  "https://knguyen7676.github.io/us-county-obesity-diabetes-analysis/county_health_data.csv",
  d3.autoType
);

// Filter Georgia counties
const georgia = data.filter(d => d.State === "Georgia");

// Select the first 10 counties alphabetically
const counties = georgia
  .sort((a, b) => d3.ascending(a.County, b.County))
  .slice(0, 10);

// Select the SVG canvas
const svg = d3.select("svg");

// Set chart dimensions
const width = 1300;
const height = 500;

const margin = {
  top: 90,
  right: 40,
  bottom: 100,
  left: 80
};

// Create the chart title
svg.append("text")
  .attr("x", width / 2)
  .attr("y", 35)
  .attr("text-anchor", "middle")
  .style("font-size", "24px")
  .style("font-weight", "bold")
  .text("Obesity and Diabetes Prevalence Across Georgia Counties");

// Create the horizontal scale
const x = d3.scaleBand()
  .domain(counties.map(d => d.County))
  .range([margin.left, width - margin.right])
  .padding(0.25);

// Create the vertical scale
const y = d3.scaleLinear()
  .domain([0, 60])
  .range([height - margin.bottom, margin.top]);

// Create obesity rectangles
svg.selectAll(".obesity")
  .data(counties)
  .join("rect")
  .attr("class", "obesity")
  .attr("x", d => x(d.County))
  .attr("y", d => y(d.Obesity))
  .attr("width", x.bandwidth() / 2)
  .attr("height", d => y(0) - y(d.Obesity))
  .attr("fill", "seagreen");

// Create diabetes rectangles
svg.selectAll(".diabetes")
  .data(counties)
  .join("rect")
  .attr("class", "diabetes")
  .attr("x", d => x(d.County) + x.bandwidth() / 2)
  .attr("y", d => y(d.Diabetes))
  .attr("width", x.bandwidth() / 2)
  .attr("height", d => y(0) - y(d.Diabetes))
  .attr("fill", "darkorange");

// Add the horizontal axis
svg.append("g")
  .attr("transform", `translate(0,${height - margin.bottom})`)
  .call(d3.axisBottom(x));

// Add the vertical axis
svg.append("g")
  .attr("transform", `translate(${margin.left},0)`)
  .call(d3.axisLeft(y));

// Add the vertical axis label
svg.append("text")
  .attr("transform", "rotate(-90)")
  .attr("x", -height / 2)
  .attr("y", 25)
  .attr("text-anchor", "middle")
  .text("Prevalence (%)");

// Add the horizontal axis label
svg.append("text")
  .attr("x", width / 2)
  .attr("y", 445)
  .attr("text-anchor", "middle")
  .text("Georgia Counties");

// Add obesity legend
svg.append("rect")
  .attr("x", 480)
  .attr("y", 55)
  .attr("width", 18)
  .attr("height", 18)
  .attr("fill", "seagreen");

svg.append("text")
  .attr("x", 505)
  .attr("y", 69)
  .text("Obesity");

// Add diabetes legend
svg.append("rect")
  .attr("x", 650)
  .attr("y", 55)
  .attr("width", 18)
  .attr("height", 18)
  .attr("fill", "darkorange");

svg.append("text")
  .attr("x", 675)
  .attr("y", 69)
  .text("Diabetes");

// Add dataset information
svg.append("text")
  .attr("x", width / 2)
  .attr("y", 480)
  .attr("text-anchor", "middle")
  .style("font-size", "14px")
  .text("Source: CDC PLACES | 2022 | First 10 Georgia counties alphabetically");
