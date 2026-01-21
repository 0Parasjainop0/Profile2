import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const ShaderPreloader = () => {
    const containerRef = useRef(null)
    const sceneRef = useRef(null)

    useEffect(() => {
        if (!containerRef.current) return

        const container = containerRef.current

        // Vertex shader
        const vertexShader = `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `

        // Fragment shader - Vibrant Purple themed animation
        const fragmentShader = `
      #define TWO_PI 6.2831853072
      #define PI 3.14159265359

      precision highp float;
      uniform vec2 resolution;
      uniform float time;

      void main(void) {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        float t = time * 0.05;
        float lineWidth = 0.002;

        vec3 color = vec3(0.0);
        
        // Vibrant purple-pink-cyan color palette
        vec3 color1 = vec3(0.55, 0.32, 1.0);   // Electric Purple #8C52FF
        vec3 color2 = vec3(0.93, 0.29, 0.60);  // Hot Pink #EC4899
        vec3 color3 = vec3(0.13, 0.83, 0.93);  // Cyan #22D3EE
        
        for(int i = 0; i < 6; i++) {
          float fi = float(i);
          float intensity = lineWidth * (fi * fi + 1.0) / abs(fract(t - fi * 0.02) * 5.0 - length(uv) + mod(uv.x + uv.y, 0.25));
          
          // Blend between colors based on iteration
          float blend = sin(t * 2.0 + fi * 0.5) * 0.5 + 0.5;
          vec3 lineColor = mix(color1, mix(color2, color3, blend), fract(fi * 0.33 + t));
          
          color += lineColor * intensity * 0.5;
        }
        
        // Add subtle purple ambient glow
        float glow = 0.015 / (0.4 + length(uv) * 0.6);
        color += vec3(0.45, 0.15, 0.70) * glow;
        
        // Subtle dark purple background
        color += vec3(0.01, 0.0, 0.02);
        
        gl_FragColor = vec4(color, 1.0);
      }
    `

        // Initialize Three.js scene
        const camera = new THREE.Camera()
        camera.position.z = 1

        const scene = new THREE.Scene()
        const geometry = new THREE.PlaneGeometry(2, 2)

        const uniforms = {
            time: { type: 'f', value: 1.0 },
            resolution: { type: 'v2', value: new THREE.Vector2() },
        }

        const material = new THREE.ShaderMaterial({
            uniforms: uniforms,
            vertexShader: vertexShader,
            fragmentShader: fragmentShader,
        })

        const mesh = new THREE.Mesh(geometry, material)
        scene.add(mesh)

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(window.devicePixelRatio)

        container.appendChild(renderer.domElement)

        // Handle resize
        const onWindowResize = () => {
            const width = container.clientWidth
            const height = container.clientHeight
            renderer.setSize(width, height)
            uniforms.resolution.value.x = renderer.domElement.width
            uniforms.resolution.value.y = renderer.domElement.height
        }

        onWindowResize()
        window.addEventListener('resize', onWindowResize, false)

        // Animation loop
        let animationId = 0
        const animate = () => {
            animationId = requestAnimationFrame(animate)
            uniforms.time.value += 0.05
            renderer.render(scene, camera)
        }

        sceneRef.current = {
            camera,
            scene,
            renderer,
            uniforms,
            animationId,
        }

        animate()

        // Cleanup
        return () => {
            window.removeEventListener('resize', onWindowResize)

            if (sceneRef.current) {
                cancelAnimationFrame(animationId)

                if (container && sceneRef.current.renderer.domElement) {
                    container.removeChild(sceneRef.current.renderer.domElement)
                }

                sceneRef.current.renderer.dispose()
                geometry.dispose()
                material.dispose()
            }
        }
    }, [])

    return (
        <div
            ref={containerRef}
            className="shader-preloader-canvas"
        />
    )
}

export default ShaderPreloader
