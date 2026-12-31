import type { Model, PartHeader, PartName, SculptedPart } from '../types'

const HEADER_START = 4
const QUANTIZATION_STEPS = 4095

export async function loadModel(url: string) {
  const response = await fetch(url)

  if (!response.ok || !response.body) throw new Error(response.statusText)

  const stream = response.body.pipeThrough(new DecompressionStream('gzip'))

  return unpackModel(await new Response(stream).arrayBuffer())
}

function unpackModel(buffer: ArrayBuffer) {
  const headerLength = new DataView(buffer).getUint32(0, true)
  const header: Record<PartName, PartHeader> = JSON.parse(
    new TextDecoder().decode(new Uint8Array(buffer, HEADER_START, headerLength)),
  )
  let offset = HEADER_START + headerLength

  function unpackPart({ min, size, vertices, indices }: PartHeader) {
    const points = new Uint16Array(buffer, offset, vertices * 3)
    offset += points.byteLength

    const triangles = new Uint16Array(buffer, offset, indices)
    offset += triangles.byteLength

    const normals = new Int8Array(buffer, offset, vertices * 3)
    offset += normals.byteLength + (normals.byteLength % 2)

    accumulate(points, 3)
    accumulate(triangles, 1)
    accumulate(normals, 3)

    const part: SculptedPart = {
      positions: Float32Array.from(
        points,
        (value, index) => (value / QUANTIZATION_STEPS) * size + min[index % 3],
      ),
      indices: triangles,
      normals,
    }

    return part
  }

  const model: Model = {
    hoodUp: unpackPart(header.hoodUp),
    hoodie: unpackPart(header.hoodie),
    shoe: unpackPart(header.shoe),
    sole: unpackPart(header.sole),
    mitt: unpackPart(header.mitt),
    grip: unpackPart(header.grip),
  }

  return model
}

function accumulate(values: Uint16Array | Int8Array, stride: number) {
  for (let index = stride; index < values.length; index++) {
    values[index] += values[index - stride]
  }
}
