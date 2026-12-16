import {
  AmbientLight, BackSide, ConeGeometry, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial,
  MeshPhongMaterial, PerspectiveCamera, Scene, Shape, SphereGeometry, TorusGeometry, Vector2, WebGLRenderer,
} from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

// Use the same tooth spacing on both wheels so they stay meshed as they turn.
const toothRadius = .06
const largeTeeth = 10
const smallTeeth = 7

function gearGeometry(teeth: number) {
  const radius = teeth * toothRadius
  const pitch = 2 * Math.PI / teeth
  const points: Vector2[] = []
  const profile = [[-.31, radius - .09], [-.12, radius + .05], [.12, radius + .05], [.31, radius - .09]]
  for (let i = 0; i < teeth; i++) {
    for (const [offset, r] of profile) {
      const angle = (i + offset) * pitch
      points.push(new Vector2(r * Math.cos(angle), r * Math.sin(angle)))
    }
  }
  return new ExtrudeGeometry(new Shape(points), {
    depth:.18, bevelThickness:.018, bevelSize:.013, bevelSegments:3,
  }).translate(0, 0, -.09)
}

function createSculptures() {
  // The illustrated SVGs and the 3D models use the same ink and pigments in both themes.
  const style = getComputedStyle(document.body)
  const colors = {
    red: style.getPropertyValue("--tomato").trim(),
    cream: style.getPropertyValue("--icon-cream").trim(),
    blue: style.getPropertyValue("--icon-blue").trim(),
    gold: style.getPropertyValue("--sun").trim(),
    ink: style.getPropertyValue("--ink").trim(),
    coral: style.getPropertyValue("--icon-coral").trim(),
  }
  const paint = new Map<string, MeshPhongMaterial>()
  const outline = new MeshBasicMaterial({ color: colors.ink, side: BackSide })
  // One continuous bevel keeps the tick joined as the medal turns.
  const check = new Shape()
  check.moveTo(-.29, .005)
  check.lineTo(-.21, .09)
  check.lineTo(-.07, -.05)
  check.lineTo(.21, .23)
  check.lineTo(.29, .145)
  check.lineTo(-.07, -.22)
  check.closePath()
  const shapes = {
    largeGear: gearGeometry(largeTeeth),
    smallGear: gearGeometry(smallTeeth),
    check: new ExtrudeGeometry(check, { depth:.05, bevelThickness:.012, bevelSize:.012, bevelSegments:3 }),
    orbit: new TorusGeometry(.92, .125, 16, 80),
    gore: new SphereGeometry(1, 5, 16, 0, Math.PI / 5),
    oval: new SphereGeometry(1, 36, 24),
    drum: new CylinderGeometry(1, 1, 2, 48).rotateZ(Math.PI / 2),
    wing: new RoundedBoxGeometry(2, 2, 2, 5, .68),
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
      edge.scale.set(1 + .022 / w, 1 + .022 / h, 1 + .022 / d)
      mesh.add(edge)
    }
    parent.add(mesh)
    return mesh
  }

  // Stubby racing biplane. Broad, contrasting bands stay legible at menu size.
  const plane = new Group()
  part(plane, "oval", "red", -.04, 0, 0, .88, .285, .285)
  part(plane, "oval", "gold", -.73, .16, 0, .16, .31, .05).rotation.z = .41
  part(plane, "oval", "red", -.74, .02, 0, .22, .04, .42)
  part(plane, "oval", "blue", -.14, .22, 0, .27, .225, .2)
  part(plane, "oval", "cream", -.23, .36, .126, .076, .023, .02).rotation.z = .26
  part(plane, "drum", "cream", .44, 0, 0, .083, .268, .268)
  part(plane, "drum", "red", .61, 0, 0, .112, .28, .28)
  part(plane, "drum", "ink", .73, 0, 0, .025, .23, .23)
  part(plane, "oval", "gold", .78, 0, 0, .09, .15, .15)
  for (const side of [-1, 1]) {
    const upper = side === 1
    const y = upper ? .51 : -.155
    const x = upper ? .2 : .04
    part(plane, "wing", "gold", x, y, 0, .295, .05, 1.02)
    for (const tip of [-1, 1]) {
      part(plane, "block", "red", x, y, tip * .72, .257, .053, .045)
    }
    part(plane, "block", "ink", .12, .18, side * .61, .029, .35, .025).rotation.z = -.24
    part(plane, "block", "ink", .24, -.32, side * .16, .029, .16, .028).rotation.z = .22
    part(plane, "oval", "ink", .27, -.46, side * .18, .134, .134, .065)
    part(plane, "oval", "cream", .27, -.46, side * .232, .07, .07, .021)
    part(plane, "oval", "gold", -.34, .04, side * .246, .095, .095, .033)
  }
  const prop = new Group()
  prop.position.x = .87
  plane.add(prop)
  for (const side of [-1, 1]) {
    part(prop, "oval", "ink", 0, side * .255, 0, .042, .258, .083)
    part(prop, "oval", "gold", 0, side * .477, 0, .035, .044, .05)
  }
  part(prop, "oval", "red", .06, 0, 0, .12, .115, .115)

  const bulb = new Group()
  part(bulb, "oval", "gold", 0, .21, 0, .63, .67, .63)
  part(bulb, "oval", "cream", -.29, .52, .45, .09, .17, .06).rotation.z = -.45
  part(bulb, "block", "gold", 0, -.35, 0, .31, .22, .27)
  for (let i = 0; i < 3; i++) {
    part(bulb, "oval", "blue", 0, -.56 - i * .12, 0, .35 - i * .04, .1, .3)
  }
  for (const side of [-1, 1]) {
    part(bulb, "block", "ink", .12 * side, -.13, .603, .018, .2, .02).rotation.z = -.42 * side
    part(bulb, "oval", "gold", .89 * side, .46, 0, .14, .045, .045).rotation.z = .33 * side
  }

  const lock = new Group()
  const latch = part(lock, "ring", "cream", 0, .24, 0, .5, .61, .57)
  part(lock, "block", "blue", 0, -.25, 0, .67, .5, .27)
  part(lock, "oval", "gold", 0, -.25, .26, .31, .31, .075)
  part(lock, "oval", "ink", 0, -.2, .34, .105, .105, .025)
  part(lock, "cone", "ink", 0, -.32, .34, .08, .11, .02)

  const rocket = new Group()
  part(rocket, "oval", "cream", 0, .12, 0, .36, .72, .36)
  part(rocket, "oval", "red", 0, .55, 0, .296, .375, .296)
  part(rocket, "oval", "gold", 0, .19, .33, .205, .205, .052)
  part(rocket, "oval", "blue", 0, .19, .38, .143, .143, .04)
  for (const side of [-1, 1]) {
    part(rocket, "oval", "red", side * .34, -.37, 0, .12, .32, .09).rotation.z = side * .54
  }
  const flame = part(rocket, "oval", "gold", 0, -.71, 0, .15, .24, .13)
  part(rocket, "oval", "ink", 0, -.51, 0, .24, .08, .24)

  const computer = new Group()
  part(computer, "block", "cream", 0, .1, 0, .68, .54, .42)
  part(computer, "block", "ink", 0, .14, .4, .59, .42, .09)
  part(computer, "block", "blue", 0, .14, .47, .54, .37, .06)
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

  const gears = new Group()
  function wheel(shape: "largeGear" | "smallGear", color: "gold" | "red", x: number, hub: number) {
    const wheel = new Group()
    wheel.position.x = x
    part(wheel, shape, color, 0, 0, 0, 1, 1, 1)
    part(wheel, "drum", "cream", 0, 0, .11, .04, hub, hub).rotation.y = Math.PI / 2
    part(wheel, "drum", "blue", 0, 0, .15, .045, hub * .68, hub * .68).rotation.y = Math.PI / 2
    part(wheel, "block", "ink", 0, 0, .2, hub * .39, .025, .01)
    gears.add(wheel)
    return wheel
  }
  const largeGear = wheel("largeGear", "gold", -smallTeeth * toothRadius, .29)
  const smallGear = wheel("smallGear", "red", largeTeeth * toothRadius, .2)

  const planet = new Group()
  part(planet, "oval", "gold", 0, 0, 0, .63, .63, .63)
  part(planet, "orbit", "red", 0, 0, 0, 1, 1, .36).rotation.x = Math.PI / 2
  const moon = part(planet, "oval", "blue", .74, .53, 0, .14, .14, .14)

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
  part(balloon, "block", "blue", 0, -.63, 0, .23, .055, .2)
  for (const x of [-.16,.16]) {
    for (const z of [-.12,.12]) part(balloon, "block", "ink", x, -.47, z, .016, .17, .016)
  }

  const medal = new Group()
  for (const side of [-1, 1]) {
    part(medal, "block", "red", side * .26, -.4, 0, .19, .45, .055).rotation.z = side * .33
  }
  part(medal, "drum", "gold", 0, .18, .1, .105, .66, .66).rotation.y = Math.PI / 2
  part(medal, "orbit", "cream", 0, .18, .21, .55, .55, .36)
  part(medal, "drum", "blue", 0, .18, .20, .03, .46, .46).rotation.y = Math.PI / 2
  part(medal, "check", "cream", 0, .18, .23, 1, 1, 1)

  // The messenger carries the letter by its top edge. Each wing turns at the shoulder.
  const bird = new Group()
  part(bird, "oval", "coral", -.16, -.02, 0, .55, .38, .36).rotation.z = .15
  part(bird, "oval", "cream", -.06, -.15, .04, .44, .28, .33).rotation.z = .18
  part(bird, "oval", "coral", .27, .16, 0, .395, .4, .38)
  part(bird, "oval", "ink", .39, .23, .354, .057, .085, .042)
  part(bird, "oval", "cream", .404, .263, .39, .013, .015, .012)
  part(bird, "oval", "red", .28, .064, .367, .065, .032, .015)
  part(bird, "cone", "gold", .73, .09, .09, .106, .16, .11).rotation.z = -1.7
  for (const side of [-1, 1]) {
    part(bird, "oval", "red", -.75, .028 + side * .07, 0, .28, .073, .088).rotation.z = -.19 - side * .24
    part(bird, "oval", "coral", .14 + side * .06, .55, 0, .055, .135, .057).rotation.z = .8 + side * .24
  }
  const wings = [-1, 1].map(side => {
    const wing = new Group()
    wing.position.set(-.12, .02, side * .29)
    bird.add(wing)
    for (let i = 0; i < 3; i++) {
      part(wing, "oval", i === 0 ? "coral" : "gold", -.34 - i * .036, -.12 + i * .13, side * .095,
        .26 + i * .035, .09, .075).rotation.z = .24 - i * .19
    }
    part(wing, "oval", "gold", -.14, 0, side * .12, .244, .206, .108)
    return wing
  })
  const letter = new Group()
  bird.add(letter)
  letter.position.set(.735, .04, .11)
  part(letter, "block", "cream", 0, -.19, 0, .27, .19, .032)
  for (const side of [-1, 1]) {
    part(letter, "block", "ink", side * .12, -.115, .034, .148, .014, .008).rotation.z = side * .6
  }
  part(letter, "oval", "red", 0, -.195, .045, .05, .05, .022)

  const camera = new Group()
  // Recess the body under the top plate so their side faces never share a plane.
  part(camera, "block", "blue", 0, -.12, 0, .765, .43, .27)
  part(camera, "block", "cream", 0, .35, 0, .79, .15, .29)
  part(camera, "block", "ink", 0, .54, 0, .26, .13, .16)
  part(camera, "block", "red", -.53, .54, 0, .11, .08, .12)
  part(camera, "block", "gold", .51, .35, .29, .14, .075, .04)
  part(camera, "oval", "ink", -.04, -.04, .33, .46, .46, .26)
  part(camera, "ring", "gold", -.04, -.04, .49, .37, .37, .46)
  const glint = part(camera, "oval", "cream", -.14, .06, .58, .075, .075, .018)

  return {
    bird(p: number, distance: number) {
      // One wingbeat per 360px of travel, even while the heading is pinned.
      const phase = distance * 2 * Math.PI / 360
      const beat = Math.sin(phase)
      bird.rotation.set(.08, -.18 + (p - .5) * .6, .055 * Math.cos(p * Math.PI * 2))
      bird.position.y = .045 * Math.cos(phase)
      wings[0].rotation.z = -1.15 - .47 * beat
      wings[1].rotation.z = -.49 - .63 * beat
      letter.rotation.z = -.21 + .07 * Math.sin(phase - .6)
      return bird
    },
    gears(p: number) {
      gears.rotation.set(-.32, (p - .7) * 1.25, -.43)
      largeGear.rotation.z = p * Math.PI
      smallGear.rotation.z = Math.PI + (Math.PI - largeGear.rotation.z * largeTeeth) / smallTeeth
      return gears
    },
    balloon(p: number) {
      balloon.rotation.set(.13, p * 2.6, .19 * Math.cos(p * 7))
      return balloon
    },
    medal(p: number) {
      medal.rotation.set(.08, 1.65 * (p - .55), -.2 + p * .46)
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
      planet.rotation.set(.32, 0, -.65 + p * 1.3, "ZXY")
      moon.position.set(.65 * Math.cos(7 * p), .76, .48 * Math.sin(7 * p))
      return planet
    },
    plane(bank: number, propAngle = 0, turn = 0) {
      // Roll the wings around the fuselage while CSS steers the nose.
      plane.rotation.set(.21 + bank * .014, -.45 - bank * .006 - turn * (Math.PI - .9), .145, "ZYX")
      prop.rotation.x = propAngle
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
  const resolution = Math.min(512, Math.max(384, Math.round(256 * window.devicePixelRatio)))
  renderer.setSize(resolution, resolution, false)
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
  const reviews = document.getElementById("testimonials")
  let frame = 0
  let bank = 0
  let propAngle = 0

  function flyingPlane(canvas: HTMLCanvasElement) {
    // The return animation continues after the document has stopped scrolling.
    const flight = canvas.getAnimations().find(animation => animation.id.startsWith("return-"))
    const t = flight?.effect?.getComputedTiming().progress
    if (!flight || t == null) return models.plane(bank, propAngle)
    const turn = flight.id === "return-turn"
      ? Math.max(0, Math.min(1, (t - .14) / .18, (.87 - t) / .2))
      : 0
    schedule()
    return models.plane(bank, propAngle + t * Math.PI * 10, turn)
  }

  function draw() {
    frame = 0
    if (context?.isContextLost()) return
    for (const canvas of canvases) {
      if (canvas.hidden || !visible.has(canvas)) continue
      const name = canvas.dataset.sculpture as SculptureName
      const target = canvas.getContext("2d")
      if (!target) continue
      // Use section bounds for the rising balloon and the sticky review heading.
      const bounds = name === "balloon" ? canvas.parentElement : name === "bird" ? reviews : canvas
      const { top, height, width } = (bounds ?? canvas).getBoundingClientRect()
      const distance = window.innerHeight - top
      const progress = Math.min(1, Math.max(0, distance / (window.innerHeight + height)))
      const model = name === "plane" ? flyingPlane(canvas) : models[name](progress, distance)
      scene.add(model)
      renderer.render(scene, camera)
      scene.remove(model)
      // Prefilter the small plane before compositing. Scaling a large, rotating
      // texture straight to toolbar size causes shimmer on the wings and prop.
      const pixels = name === "plane" && width < 155
        ? Math.round(resolution / 2) : resolution
      if (canvas.width !== pixels) canvas.width = canvas.height = pixels
      target.imageSmoothingQuality = "high"
      target.clearRect(0, 0, pixels, pixels)
      target.drawImage(surface, 0, 0, pixels, pixels)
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
    observer.observe(canvas)
  })
  window.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule)
  surface.addEventListener("webglcontextrestored", schedule)

  function dispose() {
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

  return {
    dispose,
    movePlane(degrees: number, dt: number) {
      bank = degrees
      // Keep the prop turning forward on scroll reversal. Stop rendering at rest.
      propAngle += dt * .027
      schedule()
    },
  }
}
