import {
  AmbientLight, BackSide, ConeGeometry, DirectionalLight, Group, Mesh, MeshBasicMaterial,
  MeshPhongMaterial, PerspectiveCamera, Scene, SphereGeometry, TorusGeometry, WebGLRenderer,
} from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

function createSculptures() {
  const colors = { red: 0xe93b23, cream: 0xfff6d5, teal: 0x13ced3, gold: 0xffbc14, ink: 0x111733 }
  const paint = new Map<string, MeshPhongMaterial>()
  const outline = new MeshBasicMaterial({ color: colors.ink, side: BackSide })
  const shapes = {
    gore: new SphereGeometry(1, 5, 16, 0, Math.PI / 5),
    oval: new SphereGeometry(1, 24, 16),
    block: new RoundedBoxGeometry(2, 2, 2, 2, .32),
    ring: new TorusGeometry(.8, .2, 10, 32),
    cone: new ConeGeometry(1, 2, 28),
  }
  // A slightly larger reverse-facing shell inks each part's silhouette.
  function part(parent: Group, shape: keyof typeof shapes, color: keyof typeof colors,
    x: number, y: number, z: number, w: number, h: number, d: number) {
    let material = paint.get(color)
    if (!material) {
      material = new MeshPhongMaterial({ color: colors[color], specular: 0x555555, shininess: 45 })
      paint.set(color, material)
    }
    const mesh = new Mesh(shapes[shape], material)
    mesh.position.set(x, y, z)
    mesh.scale.set(w, h, d)
    if (color !== "ink") {
      const edge = new Mesh(shapes[shape], outline)
      edge.scale.set(1 + .017 / w, 1 + .017 / h, 1 + .017 / d)
      mesh.add(edge)
    }
    parent.add(mesh)
    return mesh
  }

  const plane = new Group()
  part(plane, "oval", "red", 0, 0, 0, .86, .245, .245)
  part(plane, "oval", "gold", -.69, .16, 0, .15, .27, .04).rotation.z = .35
  part(plane, "oval", "red", -.71, 0, 0, .21, .036, .44)
  part(plane, "oval", "teal", .02, .18, 0, .23, .2, .17)
  part(plane, "oval", "cream", .59, 0, 0, .13, .22, .22)
  for (const side of [-1, 1]) {
    part(plane, "oval", "gold", .13, side === 1 ? .45 : -.14, 0, .29, .05, 1.06)
    part(plane, "block", "ink", .13, .15, side * .73, .018, .3, .018)
    part(plane, "block", "ink", .18, -.29, side * .13, .02, .14, .02)
    part(plane, "oval", "ink", .18, -.4, side * .14, .11, .11, .05)
    part(plane, "oval", "cream", .18, -.4, side * .18, .055, .055, .025)
  }
  const prop = new Group()
  prop.position.x = .86
  plane.add(prop)
  part(prop, "oval", "ink", 0, 0, 0, .035, .47, .059)
  part(prop, "oval", "red", .04, 0, 0, .115, .115, .115)

  const bulb = new Group()
  part(bulb, "oval", "gold", 0, .21, 0, .63, .67, .63)
  part(bulb, "oval", "cream", -.29, .52, .45, .09, .17, .06).rotation.z = -.45
  part(bulb, "block", "gold", 0, -.35, 0, .31, .22, .27)
  for (let i = 0; i < 3; i++) {
    part(bulb, "oval", "teal", 0, -.56 - i * .12, 0, .35 - i * .04, .1, .3)
  }
  for (const side of [-1, 1]) {
    part(bulb, "block", "ink", .12 * side, -.13, .603, .018, .2, .02).rotation.z = -.42 * side
    part(bulb, "oval", "gold", .89 * side, .46, 0, .14, .045, .045).rotation.z = .33 * side
  }

  const lock = new Group()
  const latch = part(lock, "ring", "cream", 0, .24, 0, .5, .61, .57)
  part(lock, "block", "teal", 0, -.25, 0, .67, .5, .27)
  part(lock, "oval", "gold", 0, -.25, .26, .31, .31, .075)
  part(lock, "oval", "ink", 0, -.2, .34, .105, .105, .025)
  part(lock, "cone", "ink", 0, -.32, .34, .08, .11, .02)

  const rocket = new Group()
  part(rocket, "oval", "cream", 0, .12, 0, .36, .72, .36)
  part(rocket, "cone", "red", 0, .72, 0, .313, .26, .313)
  part(rocket, "oval", "gold", 0, .19, .33, .205, .205, .052)
  part(rocket, "oval", "teal", 0, .19, .38, .143, .143, .04)
  for (const side of [-1, 1]) {
    part(rocket, "oval", "red", side * .34, -.37, 0, .12, .32, .09).rotation.z = side * .54
  }
  const flame = part(rocket, "oval", "gold", 0, -.71, 0, .15, .24, .13)
  part(rocket, "oval", "ink", 0, -.51, 0, .24, .08, .24)

  const computer = new Group()
  part(computer, "block", "cream", 0, .1, 0, .68, .54, .42)
  part(computer, "block", "ink", 0, .14, .4, .59, .42, .09)
  part(computer, "block", "teal", 0, .14, .47, .54, .37, .06)
  for (const side of [-1, 1]) {
    part(computer, "oval", "ink", side * .17, .19, .54, .044, .09, .02)
    part(computer, "oval", "red", side * .69, .06, 0, .13, .25, .22)
  }
  const smile = part(computer, "oval", "ink", 0, -.02, .54, .11, .064, .02)
  part(computer, "block", "cream", 0, -.51, 0, .5, .08, .33)
  part(computer, "block", "gold", 0, -.65, .49, .64, .055, .24)
  for (let i = -3; i <= 3; i++) {
    part(computer, "block", "cream", i * .16, -.58, .49, .065, .035, .16)
  }

  const planet = new Group()
  part(planet, "oval", "gold", 0, 0, 0, .63, .63, .63)
  part(planet, "ring", "red", 0, 0, 0, 1.07, 1.07, .16).rotation.x = Math.PI / 2
  part(planet, "oval", "cream", -.25, .31, .49, .08, .15, .05).rotation.z = -.55
  const moon = part(planet, "oval", "teal", .74, .53, 0, .14, .14, .14)

  // Individual gores keep the stripes on the curved surface as the balloon turns.
  const balloon = new Group()
  const envelope = new Group()
  balloon.add(envelope)
  envelope.position.y = .34
  envelope.scale.set(.58, .66, .58)
  for (let i = 0; i < 10; i++) {
    const panel = part(envelope, "gore", i % 2 ? "red" : "cream", 0, 0, 0, 1, 1, 1)
    panel.rotation.y = i * Math.PI / 5
  }
  part(balloon, "block", "gold", 0, -.32, 0, .21, .065, .21)
  part(balloon, "block", "gold", 0, -.74, 0, .2, .15, .17)
  part(balloon, "block", "teal", 0, -.63, 0, .23, .055, .2)
  for (const x of [-.16,.16]) {
    for (const z of [-.12,.12]) part(balloon, "block", "ink", x, -.47, z, .016, .17, .016)
  }

  const medal = new Group()
  for (const side of [-1, 1]) {
    part(medal, "block", "red", side * .26, -.4, 0, .19, .45, .055).rotation.z = side * .33
  }
  part(medal, "oval", "gold", 0, .18, .1, .66, .66, .12)
  part(medal, "ring", "cream", 0, .18, .2, .56, .56, .23)
  part(medal, "oval", "teal", 0, .18, .2, .45, .45, .07)
  part(medal, "block", "cream", -.14, .105, .29, .056, .14, .044).rotation.z = .8
  part(medal, "block", "cream", .089, .19, .29, .056, .25, .044).rotation.z = -.64

  const camera = new Group()
  part(camera, "block", "teal", 0, -.04, 0, .79, .51, .28)
  part(camera, "block", "cream", 0, .35, 0, .79, .15, .29)
  part(camera, "block", "ink", 0, .54, 0, .26, .13, .16)
  part(camera, "block", "red", -.53, .54, 0, .11, .08, .12)
  part(camera, "block", "gold", .53, .34, .29, .14, .075, .02)
  part(camera, "oval", "ink", -.04, -.04, .33, .46, .46, .26)
  part(camera, "ring", "gold", -.04, -.04, .49, .37, .37, .46)
  const glint = part(camera, "oval", "cream", -.14, .06, .58, .075, .075, .018)

  return {
    balloon(p: number) {
      balloon.rotation.set(.13, p * 2.6, .19 * Math.cos(p * 7))
      return balloon
    },
    medal(p: number) {
      medal.rotation.set(.1, 2.4 * (p - .55), -.24 + p * .7)
      return medal
    },
    camera(p: number) {
      camera.rotation.set(.22, 1.8 * (p - .5), .32 * Math.cos(p * 6))
      glint.position.x = -.04 + .12 * Math.sin(p * 8)
      return camera
    },
    computer(p: number) {
      computer.rotation.set(.22, -1.1 + p * 2.1, .1 * Math.cos(7 * p))
      smile.scale.y = .045 + .04 * Math.sin(p * Math.PI)
      return computer
    },
    planet(p: number) {
      planet.rotation.set(.4, 0, -.8 + p * 1.7, "ZXY")
      moon.position.set(.78 * Math.cos(7 * p), .57, .78 * Math.sin(7 * p))
      return planet
    },
    plane(p: number) {
      plane.rotation.set(.31 + .07 * Math.sin(p), -.61 + .09 * Math.sin(p), .16, "ZYX")
      prop.rotation.x = p * 48
      return plane
    },
    bulb(p: number) {
      bulb.rotation.set(.12, .6 * Math.cos(p * 6), -.45 + p)
      return bulb
    },
    lock(p: number) {
      lock.rotation.set(.18, (p - .55) * 3, -.14)
      latch.position.y = .22 + .19 * Math.max(0, 1 - p * 2)
      return lock
    },
    rocket(p: number) {
      rocket.rotation.set(.18, Math.sin(p * 6) * .42, -1 + p)
      flame.scale.y = .24 + .09 * Math.sin(p * 50)
      return rocket
    },
    dispose() {
      Object.values(shapes).forEach(shape => shape.dispose())
      paint.forEach(material => material.dispose())
      outline.dispose()
    },
  }
}

export type SculptureName = Exclude<keyof ReturnType<typeof createSculptures>, "dispose">

export function mountSculptures() {
  // Share a small drawing buffer across the illustrations, including on narrow screens.
  const surface = document.createElement("canvas")
  const context = surface.getContext("webgl2", { alpha: true, antialias: true })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas: surface, context, alpha: true })
  renderer.setSize(384, 384, false)
  const camera = new PerspectiveCamera(27, 1, .1, 10)
  camera.position.z = 5
  const scene = new Scene()
  const key = new DirectionalLight(0xfff3e4, 2.6)
  key.position.set(-3, 5, 4)
  const rim = new DirectionalLight(0xffdbb5, 3)
  rim.position.set(3, 2, -3)
  scene.add(new AmbientLight(0xffeeee, 1.15), key, rim)
  const models = createSculptures()
  const visible = new Set<Element>()
  const canvases = document.querySelectorAll<HTMLCanvasElement>("canvas[data-sculpture]")
  let frame = 0

  function draw() {
    frame = 0
    if (context?.isContextLost()) return
    for (const canvas of canvases) {
      if (canvas.hidden || (canvas.dataset.sculpture !== "plane" && !visible.has(canvas))) continue
      const target = canvas.getContext("2d")
      if (!target) continue
      const name = canvas.dataset.sculpture as SculptureName
      let progress = window.scrollY / 650
      if (name !== "plane") {
        const { top, height } = canvas.getBoundingClientRect()
        progress = Math.min(1, Math.max(0, (window.innerHeight - top) / (window.innerHeight + height)))
      }
      const model = models[name](progress)
      scene.add(model)
      renderer.render(scene, camera)
      scene.remove(model)
      target.clearRect(0, 0, 384, 384)
      target.drawImage(surface, 0, 0)
      canvas.classList.add("rendered")
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target)
      else visible.delete(entry.target)
    }
    schedule()
  })
  canvases.forEach(canvas => {
    canvas.width = canvas.height = 384
    if (canvas.dataset.sculpture !== "plane") observer.observe(canvas)
  })
  window.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule)
  surface.addEventListener("webglcontextrestored", schedule)

  return () => {
    observer.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener("scroll", schedule)
    window.removeEventListener("resize", schedule)
    surface.removeEventListener("webglcontextrestored", schedule)
    canvases.forEach(canvas => {
      canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height)
      canvas.classList.remove("rendered")
    })
    models.dispose()
    renderer.dispose()
  }
}
