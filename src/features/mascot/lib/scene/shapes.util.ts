import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  LatheGeometry,
  Mesh,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three'
import type { Material, Object3D, Vector3Tuple } from 'three'
import type { SculptedPart } from '../types'

interface Placement {
  position?: Vector3Tuple
  rotation?: Vector3Tuple
}

export const SIDES = [-1, 1] as const

export function addMesh(
  parent: Object3D,
  geometry: BufferGeometry,
  material: Material,
  { position = [0, 0, 0], rotation = [0, 0, 0] }: Placement = {},
) {
  const mesh = new Mesh(geometry, material)
  mesh.position.set(...position)
  mesh.rotation.set(...rotation)
  mesh.castShadow = true
  mesh.receiveShadow = true
  parent.add(mesh)

  return mesh
}

export function addBall(
  parent: Object3D,
  material: Material,
  position: Vector3Tuple,
  radii: Vector3Tuple,
) {
  const ball = addMesh(parent, new SphereGeometry(1, 36, 26), material, {
    position,
  })
  ball.scale.set(...radii)

  return ball
}

export function createTube(points: Vector3Tuple[], radius: number, segments = 40) {
  const curve = new CatmullRomCurve3(points.map((point) => new Vector3(...point)))
  curve.curveType = 'catmullrom'

  return new TubeGeometry(curve, segments, radius, 10)
}

export function createBand(radius: number, height: number, edge: number) {
  const corner = (startAngle: number, centerY: number) =>
    Array.from({ length: 7 }, (_, step) => {
      const angle = startAngle + (step * Math.PI) / 12

      return new Vector2(
        radius - edge + Math.cos(angle) * edge,
        centerY + Math.sin(angle) * edge,
      )
    })

  return new LatheGeometry(
    [
      new Vector2(radius - 0.07, -height / 2),
      ...corner(-Math.PI / 2, -height / 2 + edge),
      ...corner(0, height / 2 - edge),
      new Vector2(radius - 0.07, height / 2),
    ],
    56,
  )
}

export function createSculpted({ positions, indices, normals }: SculptedPart) {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new BufferAttribute(normals, 3, true))
  geometry.setIndex(new BufferAttribute(indices, 1))

  return geometry
}
