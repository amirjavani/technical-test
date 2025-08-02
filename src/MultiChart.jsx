import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const MultiSeriesChart = ({chartTitle , inputData}) => {
  const svgRef = useRef();

  useEffect(() => {
    const rawData = inputData;
    
    const seriesCount = rawData[0][1].length;
    const series = Array.from({ length: seriesCount }, (_, i) =>
      rawData.map(([x, yArray]) => ({
        x,
        y: yArray[i],
      }))
    );
    console.log(series);

    const colors = ["blue", "green", "red"]; 

    const width = 1400;
    const height = 500;
    const margin = { top: 20, right: 40, bottom: 30, left: 50 };

    const svg = d3.select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("*").remove(); 

    
    const xScale = d3.scaleLinear()
      .domain(d3.extent(rawData, d => d[0]))
      .range([margin.left, width - margin.right]);

    
    const allY = series.flat().map(d => d.y).filter(y => y !== null);
    const yScale = d3.scaleLinear()
      .domain([d3.min(allY), d3.max(allY)])
      .nice()
      .range([height - margin.bottom, margin.top]);

    
    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(xScale));

    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(yScale));

    
    series.forEach((serieData, i) => {
      const line = d3.line()
        .defined(d => d.y !== null) 
        .x(d => xScale(d.x))
        .y(d => yScale(d.y));

      svg.append("path")
        .datum(serieData)
        .attr("fill", "none")
        .attr("stroke", colors[i])
        .attr("stroke-width", 2)
        .attr("d", line);
      
      svg.append("text")
        .attr("x", width - margin.right - 60)
        .attr("y", margin.top + i * 20)
        .attr("fill", colors[i])
        .style("font-size", "12px")
        .text(`Serie ${i + 1}`);
    });
  }, []);

  return <div>
    <h2>{chartTitle } </h2>
    <svg ref={svgRef}></svg>
  </div>;
};

export default MultiSeriesChart;
