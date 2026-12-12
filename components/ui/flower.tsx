export default function Flower() {
  return (
    <g fill="currentColor">
      <circle r="8" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
        <ellipse key={angle} cy="-14" rx="5" ry="9" transform={`rotate(${angle})`} />
      ))}
    </g>
  )
}
