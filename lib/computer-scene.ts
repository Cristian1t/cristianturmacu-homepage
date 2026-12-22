import {
  AmbientLight,
  Box3,
  DirectionalLight,
  OrthographicCamera,
  Scene,
  Sphere,
  Vector3,
  WebGLRenderer
} from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

const START_ANGLE = -0.55
// Half the view height, relative to the model's radius. Large enough that no
// part of the model is cut off at any angle.
const VIEW_SCALE = 0.74

/** Renders the model into `el`. Resolves to a cleanup function, or nothing if cancelled. */
export async function mountComputer(
  el: HTMLElement,
  isCancelled: () => boolean
) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const { scene: model } = await loader.loadAsync('/computer.glb')
  if (isCancelled()) return

  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  el.appendChild(renderer.domElement)

  const scene = new Scene()
  scene.add(model, new AmbientLight(0xffffff, 2.2))

  const { center, radius } = new Box3()
    .setFromObject(model)
    .getBoundingSphere(new Sphere())
  const camera = new OrthographicCamera()
  camera.near = 0.1
  camera.far = radius * 8
  camera.position
    .set(Math.sin(START_ANGLE), 0.42, Math.cos(START_ANGLE))
    .normalize()
    .multiplyScalar(radius * 4)
    .add(center)

  const key = new DirectionalLight(0xfff4dc, 2)
  key.position
    .copy(center)
    .add(new Vector3(-1, 1.6, 1.4).multiplyScalar(radius))
  key.target.position.copy(center)
  scene.add(key, key.target)

  const controls = new OrbitControls(camera, renderer.domElement)
  controls.target.copy(center)
  controls.enableZoom = false
  controls.enablePan = false
  controls.minPolarAngle = controls.maxPolarAngle = controls.getPolarAngle()
  // Vertical swipes keep scrolling the page; horizontal ones turn the model.
  renderer.domElement.style.touchAction = 'pan-y'

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const syncMotion = () => {
    controls.autoRotate = !reducedMotion.matches
  }
  syncMotion()
  reducedMotion.addEventListener('change', syncMotion)

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = el
    if (!w || !h) return
    const halfHeight = radius * VIEW_SCALE
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.right = halfHeight * (w / h)
    camera.left = -camera.right
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
    renderer.render(scene, camera)
  }
  resize()

  let last = 0
  const tick = (now: number) => {
    controls.update(last ? Math.min((now - last) / 1000, 0.1) : 0)
    last = now
    renderer.render(scene, camera)
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(el)
  // Stop drawing while the hero is scrolled out of view.
  const visibility = new IntersectionObserver(([entry]) => {
    last = 0
    renderer.setAnimationLoop(entry.isIntersecting ? tick : null)
  })
  visibility.observe(el)

  return () => {
    renderer.setAnimationLoop(null)
    resizeObserver.disconnect()
    visibility.disconnect()
    reducedMotion.removeEventListener('change', syncMotion)
    controls.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
