"use client";

import { Canvas } from "@react-three/fiber";
import { Float, ContactShadows, Environment, Text3D, Center } from "@react-three/drei";
import { Suspense } from "react";

function AboutGeometries() {
    return (
        <group>
            {/* Floating rings representing collaboration and unity */}
            <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
                <mesh rotation={[Math.PI / 2, 0, 0]} position={[-1.5, 0, 0]}>
                    <torusGeometry args={[1, 0.1, 16, 32]} />
                    <meshStandardMaterial
                        color="#0038FF"
                        roughness={0.3}
                        metalness={0.8}
                    />
                </mesh>
            </Float>

            <Float speed={2.5} rotationIntensity={0.3} floatIntensity={1.2} delay={0.5}>
                <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]} position={[1.5, 0.5, 0]}>
                    <torusGeometry args={[0.8, 0.1, 16, 32]} />
                    <meshStandardMaterial
                        color="#e0e0e0"
                        roughness={0.2}
                        metalness={0.9}
                    />
                </mesh>
            </Float>

            {/* Central connecting element - represents "together" */}
            <Float speed={3} rotationIntensity={0.5} floatIntensity={0.8}>
                <mesh position={[0, 0, 0]}>
                    <sphereGeometry args={[0.4, 32, 32]} />
                    <meshStandardMaterial
                        color="#0038FF"
                        roughness={0.1}
                        metalness={0.9}
                        emissive="#0038FF"
                        emissiveIntensity={0.3}
                    />
                </mesh>
            </Float>

            {/* Orbiting particles representing continuous improvement */}
            {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i / 8) * Math.PI * 2;
                const radius = 2.5;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;

                return (
                    <Float
                        key={i}
                        speed={1.5 + i * 0.2}
                        rotationIntensity={0}
                        floatIntensity={0.5}
                    >
                        <mesh position={[x, Math.sin(i) * 0.5, z]}>
                            <sphereGeometry args={[0.08, 16, 16]} />
                            <meshStandardMaterial
                                color={i % 2 === 0 ? "#0038FF" : "#ffffff"}
                                emissive={i % 2 === 0 ? "#0038FF" : "#ffffff"}
                                emissiveIntensity={i % 2 === 0 ? 1 : 0.5}
                            />
                        </mesh>
                    </Float>
                );
            })}
        </group>
    );
}

export default function Scene3DAbout() {
    return (
        <div className="w-full h-full min-h-[500px]">
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                <ambientLight intensity={0.4} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} />
                <pointLight position={[0, 0, 0]} intensity={1} color="#0038FF" />

                <Suspense fallback={null}>
                    <AboutGeometries />
                    <Environment preset="studio" />
                </Suspense>

                <ContactShadows
                    position={[0, -3, 0]}
                    opacity={0.25}
                    scale={10}
                    blur={2}
                    far={4}
                />
            </Canvas>
        </div>
    );
}
