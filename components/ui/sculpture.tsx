import type { SculptureName } from "@/components/home-sculptures"

export default function Sculpture({ name, className }: { name: SculptureName; className?: string }) {
  return <canvas width={384} height={384} data-sculpture={name} className={className} aria-hidden="true" />
}
