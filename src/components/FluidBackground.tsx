"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Shader for fluid-like organic effect
const vertexShader = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;
  
  // Simplex noise functions
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  
  void main() {
    vUv = uv;
    
    float noiseFrequency = 1.5;
    float noiseAmplitude = 0.35;
    
    float elevation = snoise(vec3(position.x * noiseFrequency, position.y * noiseFrequency, uTime * 0.15)) * noiseAmplitude;
    elevation += snoise(vec3(position.x * noiseFrequency * 2.0, position.y * noiseFrequency * 2.0, uTime * 0.1)) * noiseAmplitude * 0.5;
    
    vElevation = elevation;
    
    vec3 newPosition = position;
    newPosition.z += elevation;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;
  
  void main() {
    // Base colors - moss green to cream with iridescent hints
    vec3 colorMoss = vec3(0.173, 0.243, 0.180);
    vec3 colorMossLight = vec3(0.290, 0.420, 0.306);
    vec3 colorCream = vec3(0.992, 0.988, 0.973);
    vec3 colorHoloBlue = vec3(0.831, 0.898, 0.969);
    vec3 colorHoloPurple = vec3(0.941, 0.910, 0.961);
    
    // Create organic gradient based on elevation
    float elevationMix = smoothstep(-0.3, 0.3, vElevation);
    
    // Mix between moss tones
    vec3 baseColor = mix(colorMoss, colorMossLight, elevationMix);
    
    // Add iridescent effect based on view angle simulation
    float iridescence = sin(vUv.x * 10.0 + uTime * 0.5) * 0.5 + 0.5;
    iridescence *= sin(vUv.y * 8.0 - uTime * 0.3) * 0.5 + 0.5;
    
    vec3 holoColor = mix(colorHoloBlue, colorHoloPurple, iridescence);
    
    // Blend holographic effect subtly
    vec3 finalColor = mix(baseColor, holoColor, iridescence * 0.15 + vElevation * 0.2);
    
    // Add cream highlights at peaks
    finalColor = mix(finalColor, colorCream, smoothstep(0.2, 0.35, vElevation) * 0.4);
    
    // Subtle vignette
    float vignette = 1.0 - length(vUv - 0.5) * 0.8;
    finalColor *= vignette;
    
    // Slight transparency at edges
    float alpha = smoothstep(0.0, 0.3, vignette);
    
    gl_FragColor = vec4(finalColor, alpha * 0.85);
  }
`;

function FluidMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI * 0.4, 0, Math.PI * 0.1]} position={[0, 0, 0]}>
      <planeGeometry args={[10, 10, 128, 128]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function FluidBackground() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <FluidMesh />
      </Canvas>
    </div>
  );
}
