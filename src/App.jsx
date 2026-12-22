
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import { useMemo } from "react";
import "./index.css";

function Building({ position, width, height, depth, color }) {
  return (
    <mesh position={[position[0], height / 2, position[2]]} castShadow receiveShadow>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

function City() {
  const buildings = useMemo(() => {
    const items = [];

    for (let x = -4; x <= 4; x++) {
      for (let z = -4; z <= 4; z++) {
        // Leave space for main roads
        if (x === 0 || z === 0) continue;

        const height = 1.5 + ((x * x + z * z + 3) % 5) * 0.8;

        items.push({
          id: `${x}-${z}`,
          position: [x * 2.5, 0, z * 2.5],
          width: 1.2,
          depth: 1.2,
          height,
          color:
            height > 4
              ? "#64748b"
              : height > 2.5
              ? "#94a3b8"
              : "#cbd5e1",
        });
      }
    }

    return items;
  }, []);

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={2}
        castShadow
      />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#182b35" />
      </mesh>

      {/* City grid */}
      <Grid
        position={[0, 0, 0]}
        args={[40, 40]}
        cellSize={2.5}
        cellThickness={0.5}
        sectionSize={10}
        sectionThickness={1}
        cellColor="#38505b"
        sectionColor="#54717d"
        fadeDistance={45}
        infiniteGrid={false}
      />

      {/* Main roads */}
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[2, 0.04, 40]} />
        <meshStandardMaterial color="#263238" />
      </mesh>

      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[40, 0.04, 2]} />
        <meshStandardMaterial color="#263238" />
      </mesh>

      {/* Buildings */}
      {buildings.map((building) => (
        <Building key={building.id} {...building} />
      ))}

      {/* Parks */}
      {[-7.5, 7.5].map((x) => (
        <mesh key={x} position={[x, 0.05, 0]}>
          <boxGeometry args={[3, 0.1, 3]} />
          <meshStandardMaterial color="#27845b" />
        </mesh>
      ))}

      <OrbitControls
        makeDefault
        minDistance={8}
        maxDistance={35}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 0, 0]}
      />
    </>
  );
}

function StatCard({ label, value, change }) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <strong>{value}</strong>
      <span className="stat-change">{change}</span>
    </div>
  );
}

export default function App() {
  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">IF</div>
          <div>
            <h1>INDONESIA FUTURE CITY</h1>
            <span>URBAN DEVELOPMENT SIMULATOR</span>
          </div>
        </div>

        <div className="system-status">
          <span className="status-dot" />
          SIMULATION ONLINE
        </div>
      </header>

      <section className="dashboard">
        <div className="intro">
          <div>
            <span className="eyebrow">CITY OVERVIEW / 001</span>
            <h2>Build a Better Tomorrow.</h2>
            <p>Explore, manage, and transform your future city.</p>
          </div>
          <div className="city-date">INDONESIA · 2045</div>
        </div>

        <div className="stats">
          <StatCard label="POPULATION" value="248,500" change="CITY RESIDENTS" />
          <StatCard label="TRAFFIC INDEX" value="32%" change="LOW CONGESTION" />
          <StatCard label="GREEN SPACE" value="28%" change="URBAN COVERAGE" />
          <StatCard label="CITY BUDGET" value="Rp 2.4T" change="AVAILABLE FUNDS" />
        </div>

        <div className="workspace">
          <section className="city-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">LIVE ENVIRONMENT</span>
                <h3>Urban Landscape</h3>
              </div>
              <span className="live-indicator">● LIVE 3D</span>
            </div>

            <div className="city-canvas">
              <Canvas
                shadows
                camera={{
                  position: [18, 18, 18],
                  fov: 42,
                }}
                dpr={[1, 1.5]}
              >
                <color attach="background" args={["#101c26"]} />
                <City />
              </Canvas>

              <div className="canvas-label">
                DRAG TO ROTATE · SCROLL TO ZOOM
              </div>
            </div>
          </section>

          <aside className="control-panel">
            <span className="eyebrow">CITY MANAGEMENT</span>
            <h3>Development Overview</h3>

            <div className="control-item">
              <span>Transportation</span>
              <strong>68 / 100</strong>
              <div className="progress"><div style={{ width: "68%" }} /></div>
            </div>

            <div className="control-item">
              <span>Infrastructure</span>
              <strong>82 / 100</strong>
              <div className="progress"><div style={{ width: "82%" }} /></div>
            </div>

            <div className="control-item">
              <span>Environment</span>
              <strong>74 / 100</strong>
              <div className="progress"><div style={{ width: "74%" }} /></div>
            </div>

            <div className="control-note">
              <span className="eyebrow">SYSTEM MESSAGE</span>
              <p>Your city is ready for its next development phase.</p>
            </div>
          </aside>
        </div>
      </section>

      <footer>
        <span>INDONESIA FUTURE CITY © 2026</span>
        <span>EXPERIMENTAL URBAN SIMULATION · V0.1</span>
      </footer>
    </main>
  );
}
