"use client"

import Graph from "graphology";
import { useEffect, useRef, useState } from "react";

export default function GraphVisualization() {

  const graphRef = useRef(null)
  const [sigmaInstance, setSigmaInstance] = useState(null)

  useEffect(() => {
    if (graphRef.current) {
      const Sigma = require("sigma").Sigma;
      const graph = new Graph();
      graph.addNode("1", { label: "Node 1", x: 0, y: 0, size: 10, color: "blue" });
      graph.addNode("2", { label: "Node 2", x: 1, y: 1, size: 20, color: "red" });
      graph.addEdge("1", "2", { size: 5, color: "purple" });
      setSigmaInstance(new Sigma(graph, graphRef.current))
    }
  }, [graphRef.current])

  return (
    <div
      ref={graphRef}
      style={{height: "10rem", width:"10rem"}}
    >
      {
        "lil big graph"
      }
    </div>
  )
}