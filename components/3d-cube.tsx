"use client"

import { useRef, useEffect } from "react"
import { useTheme } from "next-themes"
import * as THREE from "three"

export default function ThreeDCube() {
  const mountRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })

    renderer.setSize(200, 200)
    renderer.setClearColor(0x000000, 0)
    mountRef.current.appendChild(renderer.domElement)

    // Create cube
    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const isDark = theme === "dark"

    const materials = [
      new THREE.MeshBasicMaterial({ color: isDark ? 0x8a2be2 : 0x6d28d9, transparent: true, opacity: 0.7 }),
      new THREE.MeshBasicMaterial({ color: isDark ? 0x4b0082 : 0x8b5cf6, transparent: true, opacity: 0.7 }),
      new THREE.MeshBasicMaterial({ color: isDark ? 0x9370db : 0xa78bfa, transparent: true, opacity: 0.7 }),
      new THREE.MeshBasicMaterial({ color: isDark ? 0x800080 : 0xc4b5fd, transparent: true, opacity: 0.7 }),
      new THREE.MeshBasicMaterial({ color: isDark ? 0x9932cc : 0xddd6fe, transparent: true, opacity: 0.7 }),
      new THREE.MeshBasicMaterial({ color: isDark ? 0xba55d3 : 0xede9fe, transparent: true, opacity: 0.7 }),
    ]

    const cube = new THREE.Mesh(geometry, materials)
    scene.add(cube)

    camera.position.z = 2.5

    // Add wireframe
    const wireframeGeometry = new THREE.EdgesGeometry(geometry)
    const wireframeMaterial = new THREE.LineBasicMaterial({
      color: isDark ? 0xffffff : 0x6d28d9,
      transparent: true,
      opacity: 0.5,
    })
    const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial)
    cube.add(wireframe)

    // Animation
    let frameId: number

    const animate = () => {
      frameId = requestAnimationFrame(animate)

      cube.rotation.x += 0.01
      cube.rotation.y += 0.01

      renderer.render(scene, camera)
    }

    animate()

    // Handle mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      const rect = mountRef.current?.getBoundingClientRect()
      if (!rect) return

      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      // Map mouse position to rotation
      const rotX = (y / rect.height - 0.5) * Math.PI * 0.5
      const rotY = (x / rect.width - 0.5) * Math.PI * 0.5

      // Apply smooth rotation
      cube.rotation.x = THREE.MathUtils.lerp(cube.rotation.x, rotX, 0.05)
      cube.rotation.y = THREE.MathUtils.lerp(cube.rotation.y, rotY, 0.05)
    }

    mountRef.current.addEventListener("mousemove", handleMouseMove)

    // Cleanup
    return () => {
      cancelAnimationFrame(frameId)
      mountRef.current?.removeChild(renderer.domElement)
      mountRef.current?.removeEventListener("mousemove", handleMouseMove)

      // Dispose resources
      geometry.dispose()
      materials.forEach((material) => material.dispose())
      wireframeGeometry.dispose()
      wireframeMaterial.dispose()
    }
  }, [theme])

  return <div ref={mountRef} className="w-[200px] h-[200px] mx-auto" />
}
