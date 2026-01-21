import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import './ShaderBackground.css'

const InkWashShader = {
  vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
  fragmentShader: `
        uniform float uTime;
        uniform vec2 uResolution;
        varying vec2 vUv;

        // Noise functions for ink effect
        float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            
            float a = hash(i);
            float b = hash(i + vec2(1.0, 0.0));
            float c = hash(i + vec2(0.0, 1.0));
            float d = hash(i + vec2(1.0, 1.0));
            
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
            float value = 0.0;
            float amplitude = 0.5;
            float frequency = 1.0;
            
            for(int i = 0; i < 6; i++) {
                value += amplitude * noise(p * frequency);
                amplitude *= 0.5;
                frequency *= 2.0;
            }
            return value;
        }

        void main() {
            vec2 uv = vUv;
            float t = uTime * 0.1;
            
            // Create flowing ink patterns
            float ink1 = fbm(uv * 3.0 + vec2(t * 0.5, t * 0.3));
            float ink2 = fbm(uv * 4.0 - vec2(t * 0.3, t * 0.4));
            float ink3 = fbm(uv * 2.0 + vec2(sin(t) * 0.5, cos(t) * 0.3));
            
            // Combine ink layers
            float inkPattern = (ink1 + ink2 * 0.7 + ink3 * 0.5) / 2.2;
            
            // Add blood red mist accent
            float bloodMist = fbm(uv * 5.0 + vec2(t * 0.2, -t * 0.1)) * 0.15;
            bloodMist *= smoothstep(0.3, 0.7, inkPattern);
            
            // Base dark color
            vec3 black = vec3(0.02, 0.02, 0.02);
            vec3 darkGray = vec3(0.06, 0.06, 0.06);
            vec3 bloodRed = vec3(0.72, 0.11, 0.23); // #B81C3A
            
            // Mix colors based on patterns
            vec3 inkColor = mix(black, darkGray, inkPattern * 0.8);
            inkColor = mix(inkColor, bloodRed, bloodMist * 0.3);
            
            // Add subtle shimmer
            float shimmer = noise(uv * 100.0 + t * 2.0) * 0.02;
            inkColor += shimmer;
            
            // Vignette effect
            vec2 vigUv = vUv - 0.5;
            float vignette = 1.0 - length(vigUv) * 0.8;
            vignette = smoothstep(0.0, 1.0, vignette);
            
            inkColor *= vignette;
            
            gl_FragColor = vec4(inkColor, 1.0);
        }
    `
}

const ShaderBackground = () => {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const materialRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
    camera.position.z = 1

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Shader material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
      },
      vertexShader: InkWashShader.vertexShader,
      fragmentShader: InkWashShader.fragmentShader
    })
    materialRef.current = material

    // Plane geometry
    const geometry = new THREE.PlaneGeometry(2, 2)
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    // Animation loop
    const clock = new THREE.Clock()

    const animate = () => {
      const elapsedTime = clock.getElapsedTime()
      material.uniforms.uTime.value = elapsedTime
      renderer.render(scene, camera)
      frameRef.current = requestAnimationFrame(animate)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      renderer.setSize(width, height)
      material.uniforms.uResolution.value.set(width, height)
    }
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={containerRef} className="shader-background" />
}

export default ShaderBackground
