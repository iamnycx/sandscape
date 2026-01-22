import { mapData } from "./mapdata";

export default function PointMap() {
  return (
    <div>
      <svg
        width="1280"
        height="700"
        className=""
        viewBox="0 0 1075 1031"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {mapData.map((data, idx) => (
          <path
            key={idx}
            d={data.d}
            stroke="white"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#D7C89C"
          />
        ))}
      </svg>
    </div>
  );
}
