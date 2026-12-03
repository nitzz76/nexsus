import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TRADE_HUBS, type TradeHub } from '../../data/logisticsData';
import { createEarthTextures } from './earthTextures';

interface NexusGlobeCanvasProps {
  activeHubId: string;
  scrollProgress?: number;
  className?: string;
}

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function TradeArc({
  start,
  end,
  isHighlighted,
  speedOffset,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  isHighlighted: boolean;
  speedOffset: number;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const { curve, tubeGeo } = useMemo(() => {
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const dist = start.distanceTo(end);
    mid.normalize().multiplyScalar(2.08 + dist * 0.28);
    const c = new THREE.QuadraticBezierCurve3(start, mid, end);
    const geo = new THREE.TubeGeometry(c, 44, isHighlighted ? 0.015 : 0.008, 6, false);
    return { curve: c, tubeGeo: geo };
  }, [start, end, isHighlighted]);

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const t = (clock.getElapsedTime() * 0.34 + speedOffset) % 1;
    const pos = curve.getPointAt(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial
          color={isHighlighted ? '#f59e0b' : '#0ea5e9'}
          transparent
          opacity={isHighlighted ? 0.92 : 0.45}
        />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[isHighlighted ? 0.045 : 0.026, 12, 12]} />
        <meshBasicMaterial color={isHighlighted ? '#ffffff' : '#38bdf8'} />
      </mesh>
    </group>
  );
}

function HubMarker({
  hub,
  isActive,
}: {
  hub: TradeHub;
  isActive: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const position = useMemo(() => latLngToVector3(hub.lat, hub.lng, 2.055), [hub.lat, hub.lng]);
  const normal = useMemo(() => position.clone().normalize(), [position]);
  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    return q;
  }, [normal]);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * 3.2) * (isActive ? 0.35 : 0.15);
    ringRef.current.scale.set(s, s, 1);
  });

  return (
    <group position={position} quaternion={quaternion}>
      <mesh>
        <sphereGeometry args={[isActive ? 0.055 : 0.032, 12, 12]} />
        <meshBasicMaterial color={isActive ? '#f59e0b' : '#ffffff'} />
      </mesh>
      <mesh ref={ringRef}>
        <ringGeometry args={[isActive ? 0.075 : 0.048, isActive ? 0.102 : 0.064, 24]} />
        <meshBasicMaterial
          color={isActive ? '#fbbf24' : '#38bdf8'}
          side={THREE.DoubleSide}
          transparent
          opacity={isActive ? 0.95 : 0.7}
        />
      </mesh>
    </group>
  );
}

function AtmosphereHalo() {
  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uColor: { value: new THREE.Color('#38bdf8') },
        },
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
            gl_FragColor = vec4(uColor, intensity * 0.55);
          }
        `,
      }),
    []
  );

  return (
    <mesh scale={1.11} material={shaderMat}>
      <sphereGeometry args={[2.02, 48, 48]} />
    </mesh>
  );
}

function RealisticEarthGroup({
  activeHubId,
  scrollProgress = 0,
}: {
  activeHubId: string;
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const targetRot = useRef({ x: 0.2, y: -1.4 });

  const { colorMap, bumpMap, cloudMap } = useMemo(() => createEarthTextures(), []);

  const chennaiPos = useMemo(() => {
    const chennai = TRADE_HUBS[0];
    return latLngToVector3(chennai.lat, chennai.lng, 2.04);
  }, []);

  const hubPositions = useMemo(
    () =>
      TRADE_HUBS.map((hub) => ({
        hub,
        pos: latLngToVector3(hub.lat, hub.lng, 2.04),
      })),
    []
  );

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;

    const active = TRADE_HUBS.find((h) => h.id === activeHubId) ?? TRADE_HUBS[0];
    const desiredY = -((active.lng + 90) * (Math.PI / 180));
    const desiredX = ((active.lat * Math.PI) / 180) * 0.55;

    targetRot.current.y = THREE.MathUtils.lerp(
      targetRot.current.y,
      desiredY + Math.sin(clock.getElapsedTime() * 0.15) * 0.1 + pointer.x * 0.18,
      0.045
    );
    targetRot.current.x = THREE.MathUtils.lerp(
      targetRot.current.x,
      desiredX + pointer.y * 0.12 - scrollProgress * 0.2,
      0.045
    );

    groupRef.current.rotation.y = targetRot.current.y;
    groupRef.current.rotation.x = targetRot.current.x;

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = clock.getElapsedTime() * 0.018;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Realistic Textured Earth Sphere */}
      <mesh>
        <sphereGeometry args={[2.02, 64, 64]} />
        <meshStandardMaterial
          map={colorMap}
          bumpMap={bumpMap}
          bumpScale={0.045}
          roughness={0.78}
          metalness={0.12}
        />
      </mesh>

      {/* Subtle Rotating Cloud Layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.045, 48, 48]} />
        <meshStandardMaterial
          map={cloudMap}
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </mesh>

      {/* Atmospheric Rim Halo */}
      <AtmosphereHalo />

      {/* Subtle Orbital Ring */}
      <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
        <ringGeometry args={[2.42, 2.432, 96]} />
        <meshBasicMaterial color="#0284c7" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>

      {/* Trade arcs radiating from Chennai HQ */}
      {hubPositions.slice(1).map(({ hub, pos }, idx) => (
        <TradeArc
          key={hub.id}
          start={chennaiPos}
          end={pos}
          isHighlighted={activeHubId === hub.id || activeHubId === 'chennai'}
          speedOffset={idx * 0.19}
        />
      ))}

      {/* Hub beacons */}
      {TRADE_HUBS.map((hub) => (
        <HubMarker key={hub.id} hub={hub} isActive={hub.id === activeHubId} />
      ))}
    </group>
  );
}

export function NexusGlobeCanvas({
  activeHubId,
  scrollProgress = 0,
  className = '',
}: NexusGlobeCanvasProps) {
  return (
    <div className={`relative w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0.2, 6.1], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[6, 5, 6]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-5, -3, -4]} intensity={0.75} color="#bae6fd" />
        <RealisticEarthGroup
          activeHubId={activeHubId}
          scrollProgress={scrollProgress}
        />
      </Canvas>
    </div>
  );
}
