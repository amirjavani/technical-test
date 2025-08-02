import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const SingleChart = ({ chartTitle , inputData }) => {
  const svgRef = useRef();

  useEffect(() => {
    const rawData = inputData;
    const data = rawData.map(([x, y]) => ({ x, y }));
    console.log(data);
    const width = 1400;
    const height = 500;
    const margin = { top: 20, right: 30, bottom: 30, left: 40 };

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("*").remove(); 

    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d.x))
      .range([margin.left, width - margin.right]);

    const yScale = d3
      .scaleLinear()
      .domain([
        d3.min(data, (d) => (d.y !== null ? d.y : Infinity)),
        d3.max(data, (d) => (d.y !== null ? d.y : -Infinity)),
      ])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const line = d3
      .line()
      .defined((d) => d.y !== null) 
      .x((d) => xScale(d.x))
      .y((d) => yScale(d.y));

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(xScale));

    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(yScale));

    svg
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2)
      .attr("d", line);
  }, []);

  return <div>
    <h2>{chartTitle}</h2>
    <svg ref={svgRef}></svg>
  </div>;
};

export default SingleChart;
