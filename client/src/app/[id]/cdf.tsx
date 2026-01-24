import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ImageDataType } from "../page";
import { phiScale } from "@/lib/math";

export default function CDF({
  imageData,
}: {
  imageData: ImageDataType | null;
}) {
  const chartData = Object.entries(
    imageData?.data?.grain_prediction.distribution_mm ?? {}
  ).map(([key, value]) => ({
    name: key,
    value: phiScale(value),
    originalValue: value,
  }));

  return (
    <LineChart
      style={{ width: "100%", aspectRatio: 1.618, maxWidth: 700 }}
      data={chartData}
      margin={{
        top: 10,
        right: 10,
        bottom: 10,
        left: 10,
      }}
      layout="vertical"
    >
      <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />
      <Line
        type="monotone"
        dataKey="value"
        stroke="purple"
        strokeWidth={2}
        name="Grain Size (φ)"
      />
      <XAxis
        type="number"
        label={{ value: "Size (φ)", position: "insideBottom", offset: -10 }}
      />
      <YAxis type="category" dataKey="name" width={80} />
      <Legend align="right" />
      <Tooltip />
    </LineChart>
  );
}
