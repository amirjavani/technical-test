import React from "react";
import data from "./assets/data.json";
import SingleChart from "./SingleChart";

import MultiSeriesChart from "./MultiChart";
function ChartsComponents() {
  return (
    <ul>
      {data.map((item, index) => (
        <div key={index}>
          {Array.isArray(item.data[0][1]) ? (
            <MultiSeriesChart chartTitle={item.title} inputData={item.data} />
          ) : (
            <SingleChart
              chartTitle={item.title}
              inputData={item.data.filter((value) => value[1] != null)}
            />
          )}
        </div>
      ))}
    </ul>
  );
}

export default ChartsComponents;
