"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import * as THREE from "three";

function Wave() {
    const meshRef = useRef<THREE.Mesh>(null);

    // Create wave geometry with more vertices for smooth animation
    const geometry = useMemo(() => {
        const geo = new THREE.PlaneGeometry(10, 10, 64, 64);
        return geo;
    }, []);

    useFrame(({ clock }) => {
        if (!meshRef.current) return;

        const positions = meshRef.current.geometry.attributes.position;
        const time = clock.getElapsedTime();

        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i);
            const y = positions.getY(i);

            // Create gentle wave effect
            const waveX = Math.sin(x * 0.5 + time * 0.8) * 0.3;
            const waveY = Math.sin(y * 0.5 + time * 0.6) * 0.3;

            positions.setZ(i, waveX + waveY);
        }

        positions.needsUpdate = true;
        meshRef.current.geometry.computeVertexNormals();
    });

    return (
        <mesh
            ref={meshRef}
            geometry={geometry}
            rotation={[-Math.PI / 2.5, 0, 0]}
            position={[0, -1, 0]}
        >
            <meshStandardMaterial
                color="#0038FF"
                wireframe={true}
                transparent
                opacity={0.15}
            />
        </mesh>
    );
}

function FloatingSpheres() {
    return (
        <>
            {/* Main accent sphere */}
            <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
                <mesh position={[2, 0.5, -1]}>
                    <sphereGeometry args={[0.3, 32, 32]} />
                    <meshStandardMaterial
                        color="#0038FF"
                        roughness={0.2}
                        metalness={0.8}
                    />
                </mesh>
            </Float>

            {/* Secondary smaller spheres */}
            <Float speed={3} rotationIntensity={0.1} floatIntensity={1.5}>
                <mesh position={[-2, 1, -2]}>
                    <sphereGeometry args={[0.15, 32, 32]} />
                    <meshStandardMaterial
                        color="#e0e0e0"
                        roughness={0.3}
                        metalness={0.9}
                    />
                </mesh>
            </Float>

            <Float speed={2.5} rotationIntensity={0.1} floatIntensity={1.2}>
                <mesh position={[1.5, -0.5, -1.5]}>
                    <sphereGeometry args={[0.1, 32, 32]} />
                    <meshStandardMaterial
                        color="#0038FF"
                        roughness={0.2}
                        metalness={0.8}
                        emissive="#0038FF"
                        emissiveIntensity={0.3}
                    />
                </mesh>
            </Float>
        </>
    );
}

export default function Scene3DAbout() {
    return (
        <div className="w-full h-full min-h-[400px]">
            <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[5, 10, 5]} intensity={1} />

                <Suspense fallback={null}>
                    <Wave />
                    <FloatingSpheres />
                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
