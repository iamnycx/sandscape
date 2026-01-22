import * as React from "react";
import PointMap from "./point-map";

export default function MapPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl">Map</h1>
      <div>
        <PointMap />
      </div>
    </div>
  );
}
