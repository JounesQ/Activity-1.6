import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/*Canvas*/
const canvas = document.querySelector('canvas.webgl')

/*Scene*/
const scene = new THREE.Scene()

/*Object: solid cube*/
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0x89CFF0 })
const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

/*Edges (lines) overlay*/
const edges = new THREE.EdgesGeometry(geometry)
const line = new THREE.LineSegments(
  edges,
  new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 2 }) // black lines
)
scene.add(line)

/*Sizes*/
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
}

/*Camera*/
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

/*Controls*/
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/*Renderer*/
const renderer = new THREE.WebGLRenderer({ canvas: canvas })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/*Handle window resize*/
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight

  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()

  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/*Fullscreen toggle on double-click*/
window.addEventListener('dblclick', () => {
  const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement
  if (!fullscreenElement) {
    if (canvas.requestFullscreen) canvas.requestFullscreen()
    else if (canvas.webkitRequestFullscreen) canvas.webkitRequestFullscreen()
  } else {
    if (document.exitFullscreen) document.exitFullscreen()
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen()
  }
})

/*Animation loop*/
const clock = new THREE.Clock()

const tick = () => {
  const elapsedTime = clock.getElapsedTime()

  // Rotate cube and edges together
  cube.rotation.y = 0.3 * elapsedTime
  cube.rotation.x = 0.2 * elapsedTime
  line.rotation.y = 0.3 * elapsedTime
  line.rotation.x = 0.2 * elapsedTime

  controls.update()
  renderer.render(scene, camera)
  window.requestAnimationFrame(tick)
}

tick()
