import {
  ACESFilmicToneMapping,
  DirectionalLight,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { addLights } from './lights.util'
import { addMesh } from './shapes.util'
import { createFloorShadow } from './textures.util'

const MAX_PIXEL_RATIO = 2

export function createStage(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.debug.checkShaderErrors = false

  const scene = new Scene()
  const generator = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = generator.fromScene(room, 0.04)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.62
  room.dispose()
  generator.dispose()

  const isTouch = window.matchMedia('(pointer: coarse)').matches
  addLights(scene, isTouch ? 1024 : 2048)
  addFloor(scene)

  const camera = new PerspectiveCamera(20, 9 / 11, 0.1, 80)
  camera.position.set(0, 3, 17)
  camera.lookAt(0, 2.42, 0)

  function resize() {
    const { clientWidth, clientHeight } = canvas

    if (!clientWidth || !clientHeight) return

    renderer.setSize(clientWidth, clientHeight, false)
  }

  async function compile() {
    if (!renderer.extensions.has('KHR_parallel_shader_compile')) return

    await renderer.compileAsync(scene, camera)
  }

  function render() {
    renderer.render(scene, camera)
  }

  function dispose() {
    disposeObjects(scene)
    environment.dispose()
    renderer.dispose()
  }

  return { scene, resize, compile, render, dispose }
}

function disposeObjects(scene: Scene) {
  scene.traverse((object) => {
    if (object instanceof DirectionalLight) object.dispose()

    if (!(object instanceof Mesh)) return

    const { geometry, material } = object
    geometry.dispose()

    if (material instanceof MeshBasicMaterial) material.map?.dispose()

    if (material instanceof MeshPhysicalMaterial) material.alphaMap?.dispose()

    if (material instanceof Material) material.dispose()
  })
}

function addFloor(scene: Scene) {
  const material = new MeshBasicMaterial({
    map: createFloorShadow(),
    transparent: true,
    depthWrite: false,
  })
  const floor = addMesh(scene, new PlaneGeometry(3.8, 2.5), material, {
    position: [0, -0.01, 0.05],
    rotation: [-Math.PI / 2, 0, 0],
  })
  floor.castShadow = false
  floor.receiveShadow = false
}
