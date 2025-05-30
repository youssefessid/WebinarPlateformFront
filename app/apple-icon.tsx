import { ImageResponse } from "next/og"

export const runtime = "edge"
export const size = {
  width: 180,
  height: 180,
}
export const contentType = "image/png"


export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        fontSize: 24,
        background: "white",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "22%",
      }}
    >
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
 
        <circle cx="60" cy="60" r="20" fill="#e6156e" />

        <ellipse
          cx="60"
          cy="60"
          rx="35"
          ry="28"
          stroke="#00d4b8"
          strokeWidth="3"
          fill="none"
          transform="rotate(30, 60, 60)"
        />
        <ellipse
          cx="60"
          cy="60"
          rx="42"
          ry="32"
          stroke="#7b2cbf"
          strokeWidth="2"
          fill="none"
          transform="rotate(-15, 60, 60)"
        />

        <path d="M60,40 L70,25 L80,30" stroke="#e6156e" strokeWidth="2" fill="none" />
        <path d="M78,60 L95,55 L100,65" stroke="#00d4b8" strokeWidth="2" fill="none" />
        <path d="M60,80 L70,95 L60,100" stroke="#7b2cbf" strokeWidth="2" fill="none" />
        <path d="M42,60 L25,65 L20,55" stroke="#e6156e" strokeWidth="2" fill="none" />

        <circle cx="70" cy="25" r="3" fill="#e6156e" />
        <circle cx="95" cy="55" r="3" fill="#00d4b8" />
        <circle cx="70" cy="95" r="3" fill="#7b2cbf" />
        <circle cx="25" cy="65" r="3" fill="#e6156e" />
      </svg>
    </div>,

    {

      ...size,
    },
  )
}
