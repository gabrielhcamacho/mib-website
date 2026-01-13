"use client";

import { Canvas } from "@react-three/fiber";
import { Float, ContactShadows, Environment, MeshTransmissionMaterial } from "@react-three/drei";
import { Suspense } from "react";

function Geometries() {
    // Grid of small data blocks representing "Analytical" / "Structure"
    const blocks = Array.from({ length: 9 }).map((_, i) => {
        const x = (i % 3) - 1;
        const z = Math.floor(i / 3) - 1;
        return (
            <mesh key={i} position={[x * 0.8, 0, z * 0.8]}>
                <boxGeometry args={[0.7, 0.2, 0.7]} />
                <meshStandardMaterial
                    color="#e0e0e0"
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>
        );
    });

    return (
        <group rotation={[Math.PI / 6, Math.PI / 4, 0]}>
            {/* "Analytical": Structured Foundation / Processor */}
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                <group position={[0, -1, 0]}>
                    {/* Base Plate */}
                    <mesh position={[0, -0.2, 0]}>
                        <boxGeometry args={[3, 0.1, 3]} />
                        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
                    </mesh>

                    {/* Data Blocks Grid */}
                    <group position={[0, 0.2, 0]}>
                        {blocks}
                    </group>
                </group>
            </Float>

            {/* "Visionary": The Glowing Core / Lens hovering above */}
            <Float speed={3} rotationIntensity={0.5} floatIntensity={2}>
                <mesh position={[0, 1.5, 0]}>
                    <icosahedronGeometry args={[0.8, 0]} />
                    <MeshTransmissionMaterial
                        backside
                        backsideThickness={1}
                        thickness={3}
                        roughness={0.1}
                        transmission={0.95}
                        ior={1.5}
                        chromaticAberration={0.1}
                        anisotropy={0.3}
                        color="#0038FF"
                        distortion={0.5}
                    />
                </mesh>

                {/* Inner energy core */}
                <mesh position={[0, 1.5, 0]} scale={0.4}>
                    <octahedronGeometry />
                    <meshBasicMaterial color="white" />
                </mesh>
            </Float>

            {/* Orbiting Connections */}
            <Float speed={4} rotationIntensity={0} floatIntensity={0}>
                <group rotation={[0, 0, Math.PI / 3]}>
                    <mesh position={[2.5, 0, 0]}>
                        <sphereGeometry args={[0.1, 16, 16]} />
                        <meshStandardMaterial color="#0038FF" emissive="#0038FF" emissiveIntensity={2} />
                    </mesh>
                </group>
            </Float>
        </group>
    );
}

export default function Scene3D() {
    return (
        <div className="w-full h-full min-h-[400px]">
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 10, 5]} intensity={2} />
                <spotLight position={[-10, 10, -10]} intensity={1} color="#0038FF" />

                <Suspense fallback={null}>
                    <Geometries />
                    <Environment preset="city" />
                </Suspense>

                <ContactShadows
                    position={[0, -3.5, 0]}
                    opacity={0.4}
                    scale={10}
                    blur={2.5}
                    far={4}
                />
            </Canvas>
        </div>
    );
}
