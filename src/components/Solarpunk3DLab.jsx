import React, { useEffect, useRef, useState } from 'react'
import { MousePointerClick, Pause, Play, RotateCcw, Sparkles } from 'lucide-react'

const SCENES = {
  membrane: {
    id: 'membrane',
    label: 'PFAS Membrane Lattice',
    tagline: '3D Poly-Informatics & Donnan Transport Graph',
    summary:
      'Interactive 3D molecular & transport topology modeling polymer SMILES fingerprints, NIMS Geise bounds, and PINN-guided PFAS rejection.',
    nodes: [
      {
        id: 'pfas',
        label: 'PFAS Target',
        metric: 'PFOA · PFOS · GenX',
        detail: 'Carcinogenic EPA HI-flagged fluorochemicals targeted for selective membrane capture across pH and ionic strength.',
        color: '#D98A1C',
        pos: [0, 0, 0],
        radius: 14,
      },
      {
        id: 'rdkit',
        label: 'RDKit 2048-bit',
        metric: 'ECFP · FCFP · MACCS',
        detail: 'Polymer SMILES converted into 2048-bit fingerprints (ECFP, FCFP, E3FP, Daylight, Atom Pair, Avalon, PubChem, Pharm2D).',
        color: '#1B6B4A',
        pos: [120, -40, 50],
        radius: 11,
      },
      {
        id: 'nims',
        label: 'NIMS & Geise Bound',
        metric: '2+ Polymer Leads',
        detail: 'Mines NIMS polymer repository across MWCO, pore size, zeta potential, contact angle, charge & log Kow.',
        color: '#167C80',
        pos: [-115, -55, 45],
        radius: 11,
      },
      {
        id: 'pinns',
        label: 'PINNs Transport',
        metric: 'Size + Donnan',
        detail: 'Physics-Informed Neural Networks constrain MLPs, GNNs, and Transformers with electrostatic Donnan-exclusion physics.',
        color: '#1B6B4A',
        pos: [85, 95, -55],
        radius: 11,
      },
      {
        id: 'shap',
        label: 'SHAP XAI',
        metric: '-35% False Positives',
        detail: 'Explainable AI attribution + HPO + k-fold CV filters spurious candidates and surfaces physical structure-property drivers.',
        color: '#D98A1C',
        pos: [-95, 85, -45],
        radius: 10,
      },
      {
        id: 'agent',
        label: 'LLM + BO Agent',
        metric: '4x Speed · -40% Waste',
        detail: 'Autonomous LLM agent with Bayesian optimization, RAG, and transfer learning over QSAR/QSPR descriptors for HTVS.',
        color: '#167C80',
        pos: [0, -118, -60],
        radius: 12,
      },
      {
        id: 'wave',
        label: 'WAVE RO Design',
        metric: '-87% TDS · $0.741/m³',
        detail: '3-stage ASP/MBBR + 14 BW30-400 RO modules (2-stage 9+5 array) sized at 324 m³/day for 3,000-population city.',
        color: '#23855D',
        pos: [10, 115, 95],
        radius: 10,
      },
    ],
    edges: [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
      [1, 2], [1, 3], [2, 4], [3, 4], [1, 5], [2, 5], [3, 6], [4, 6],
    ],
  },
  neural: {
    id: 'neural',
    label: 'AI & LLM Constellation',
    tagline: '3D Neural Architecture & Alignment Topology',
    summary:
      'Explore the multi-architecture AI stack spanning graph networks, LoRA/PEFT alignment, vision segmentation, and retrieval engines.',
    nodes: [
      {
        id: 'core',
        label: 'AI Core Stack',
        metric: 'PyTorch · TF · Sklearn',
        detail: 'Unified modeling across 17+ membrane models, 90.69% R² Random Forest MLOps pipelines, and deep vision architectures.',
        color: '#1B6B4A',
        pos: [0, 0, 0],
        radius: 14,
      },
      {
        id: 'genai',
        label: 'GenAI & Alignment',
        metric: 'LoRA · DPO · RLHF · MoE',
        detail: 'Hands-on adaptation via PEFT, LoRA, and SFT plus alignment study across DPO, RLHF, and Mixture-of-Experts at SpectoV.',
        color: '#D98A1C',
        pos: [115, -50, -40],
        radius: 11,
      },
      {
        id: 'gnn',
        label: 'GNNs & Transformers',
        metric: 'Autoencoders · GPR',
        detail: 'Molecular graph learning and sequence transformers paired with Gaussian Process surrogates for property prediction.',
        color: '#167C80',
        pos: [-110, -45, 55],
        radius: 11,
      },
      {
        id: 'unet',
        label: 'U-Net + Gabor MRI',
        metric: '0.75 IoU · BraTS2020',
        detail: 'Multimodal MRI (FLAIR, T1, T1CE, T2) tumor segmentation using Gabor multi-scale texture filters and optimized U-Net.',
        color: '#1B6B4A',
        pos: [95, 90, 55],
        radius: 10,
      },
      {
        id: 'nlp',
        label: 'IRCC Patent NLP',
        metric: '250+ Patents · D3.js',
        detail: 'Automated BeautifulSoup extraction + TF-IDF & KMeans clustering for semantic patent search and TRL exploration.',
        color: '#167C80',
        pos: [-95, 85, -55],
        radius: 10,
      },
      {
        id: 'resnet',
        label: 'ResNet50 CAD Search',
        metric: '1,183 Layouts · PCA',
        detail: 'DNN feature extraction, deduplication to 173 layouts, K-Means tiering, and 7-parameter CAD similarity retrieval.',
        color: '#D98A1C',
        pos: [0, -115, 65],
        radius: 10,
      },
    ],
    edges: [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [2, 3], [3, 4], [4, 5], [5, 1], [1, 4], [2, 5],
    ],
  },
  climate: {
    id: 'climate',
    label: 'Solarpunk Climate Dome',
    tagline: '3D Water, ESG & Urban Sustainability Systems',
    summary:
      'Orbital systems map connecting AI-controlled wastewater plants, Scope 1–3 GHG dashboards, GRI 300 scoring, and climate analytics.',
    nodes: [
      {
        id: 'sdg',
        label: 'AI4SDG & Planetary Core',
        metric: '79% SDG Alignment',
        detail: '100D GloVe + cosine similarity mapping 108 AI projects across 17 UN SDGs (134/169 targets), spotlighting SDGs 3, 12, 13.',
        color: '#1B6B4A',
        pos: [0, 0, 0],
        radius: 14,
      },
      {
        id: 'wwtp',
        label: 'EnviroChamp WWTP',
        metric: '-60% Land Footprint',
        detail: 'Avery Dennison x IIE fellowship designing compact AI-controlled WWTP in GPS-X & STOAT with LEED & SDG 6 tracking.',
        color: '#167C80',
        pos: [120, -25, 45],
        radius: 12,
      },
      {
        id: 'esg',
        label: 'GSustain ESG App',
        metric: 'Scope 1, 2 & 3 GHG',
        detail: 'Next.js 14, TypeScript, PostgreSQL & Supabase RLS full-stack carbon accounting platform with Recharts KPI governance.',
        color: '#D98A1C',
        pos: [-115, -35, -50],
        radius: 11,
      },
      {
        id: 'gri',
        label: 'GRI 300 E-Matrix',
        metric: '200+ Vars · 150+ Disclosures',
        detail: '3-tier hierarchical sustainability engine converting GRI 301–305 disclosures into auditable 0–100 composite scores.',
        color: '#1B6B4A',
        pos: [85, 95, -55],
        radius: 11,
      },
      {
        id: 'era5',
        label: 'ERA5 Rainfall & Anomalies',
        metric: 'R² = 0.943 · 625 Stations',
        detail: 'Daily rainfall forecasting on ERA5 reanalysis data paired with Isolation Forest pollution anomaly detection.',
        color: '#167C80',
        pos: [-85, 95, 55],
        radius: 10,
      },
      {
        id: 'milp',
        label: 'Closed-Loop MILP',
        metric: '65% Recovery · 7.07L INR',
        detail: 'Multi-objective GAMS & CPLEX reverse logistics supply-chain optimization maximizing recovery and net profit.',
        color: '#D98A1C',
        pos: [0, -115, -35],
        radius: 10,
      },
    ],
    edges: [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [2, 3], [3, 4], [4, 5], [5, 1], [1, 3], [2, 4],
    ],
  },
}

export default function Solarpunk3DLab() {
  const [sceneKey, setSceneKey] = useState('membrane')
  const [selectedId, setSelectedId] = useState('pfas')
  const [autoRotate, setAutoRotate] = useState(true)

  const canvasRef = useRef(null)
  const rotRef = useRef({ rx: 0.28, ry: 0.45 })
  const velRef = useRef({ vx: 0, vy: 0.0045 })
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 })
  const projectedRef = useRef([])
  const autoRotateRef = useRef(autoRotate)
  const selectedIdRef = useRef(selectedId)
  const sceneKeyRef = useRef(sceneKey)

  useEffect(() => {
    autoRotateRef.current = autoRotate
  }, [autoRotate])

  useEffect(() => {
    selectedIdRef.current = selectedId
  }, [selectedId])

  useEffect(() => {
    sceneKeyRef.current = sceneKey
    setSelectedId(SCENES[sceneKey].nodes[0].id)
  }, [sceneKey])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = parent.clientWidth
      const h = parent.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      const parent = canvas.parentElement
      const w = parent ? parent.clientWidth : 520
      const h = parent ? parent.clientHeight : 400
      ctx.clearRect(0, 0, w, h)

      // Update rotation
      if (!dragRef.current.active) {
        if (autoRotateRef.current) {
          rotRef.current.ry += 0.0042
        } else {
          rotRef.current.rx += velRef.current.vx
          rotRef.current.ry += velRef.current.vy
          velRef.current.vx *= 0.92
          velRef.current.vy *= 0.92
        }
      }

      const scene = SCENES[sceneKeyRef.current]
      const { rx, ry } = rotRef.current
      const cosX = Math.cos(rx)
      const sinX = Math.sin(rx)
      const cosY = Math.cos(ry)
      const sinY = Math.sin(ry)
      const fov = 420
      const scaleFactor = Math.min(w, h) / 370

      // Draw subtle 3D geodesic orbital guide ring
      ctx.save()
      ctx.strokeStyle = 'rgba(27, 107, 74, 0.12)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let a = 0; a <= 64; a++) {
        const theta = (a / 64) * Math.PI * 2
        const gx = Math.cos(theta) * 142 * scaleFactor
        const gz = Math.sin(theta) * 142 * scaleFactor
        const gy = 0
        // Rotate Y then X
        const x1 = gx * cosY - gz * sinY
        const z1 = gx * sinY + gz * cosY
        const y2 = gy * cosX - z1 * sinX
        const z2 = gy * sinX + z1 * cosX
        const persp = fov / (fov + z2 + 120)
        const sx = w / 2 + x1 * persp
        const sy = h / 2 + y2 * persp
        if (a === 0) ctx.moveTo(sx, sy)
        else ctx.lineTo(sx, sy)
      }
      ctx.stroke()
      ctx.restore()

      // Project all nodes
      const pts = scene.nodes.map((node, index) => {
        const [ox, oy, oz] = node.pos.map((v) => v * scaleFactor)
        const x1 = ox * cosY - oz * sinY
        const z1 = ox * sinY + oz * cosY
        const y2 = oy * cosX - z1 * sinX
        const z2 = oy * sinX + z1 * cosX
        const persp = fov / (fov + z2 + 140)
        return {
          index,
          node,
          x: w / 2 + x1 * persp,
          y: h / 2 + y2 * persp,
          z: z2,
          persp,
          r: node.radius * persp * (scaleFactor * 0.95 + 0.1),
        }
      })

      projectedRef.current = pts

      // Draw edges sorted back-to-front
      const activeIdx = pts.findIndex((p) => p.node.id === selectedIdRef.current)
      scene.edges.forEach(([i, j]) => {
        const a = pts[i]
        const b = pts[j]
        const isHighlighted = i === activeIdx || j === activeIdx
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = isHighlighted
          ? 'rgba(217, 138, 28, 0.72)'
          : 'rgba(27, 107, 74, 0.22)'
        ctx.lineWidth = isHighlighted ? 2.1 : 1.15
        ctx.stroke()
      })

      // Sort nodes back-to-front for painter's algorithm
      const sorted = [...pts].sort((a, b) => b.z - a.z)
      sorted.forEach((p) => {
        const isSelected = p.node.id === selectedIdRef.current

        // Outer halo for selected node
        if (isSelected) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r + 8, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(244, 185, 66, 0.26)'
          ctx.fill()
          ctx.strokeStyle = '#D98A1C'
          ctx.lineWidth = 1.6
          ctx.stroke()
        }

        // Node sphere fill
        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(4, p.r), 0, Math.PI * 2)
        ctx.fillStyle = p.node.color
        ctx.fill()
        ctx.strokeStyle = '#FFFFFF'
        ctx.lineWidth = 2
        ctx.stroke()

        // Specular highlight dot
        ctx.beginPath()
        ctx.arc(p.x - p.r * 0.28, p.y - p.r * 0.28, Math.max(1.5, p.r * 0.24), 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255,255,255,0.65)'
        ctx.fill()

        // Label pill
        ctx.font = `${isSelected ? '600' : '500'} 11px "Plus Jakarta Sans", sans-serif`
        const label = p.node.label
        const tw = ctx.measureText(label).width
        const lx = p.x - tw / 2 - 7
        const ly = p.y + p.r + 7
        ctx.fillStyle = isSelected ? '#14241B' : 'rgba(255, 255, 255, 0.9)'
        ctx.strokeStyle = isSelected ? '#14241B' : 'rgba(184, 209, 180, 0.9)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.roundRect(lx, ly, tw + 14, 20, 10)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = isSelected ? '#FFFFFF' : '#14241B'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(label, p.x, ly + 10)
      })

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY, moved: false }
  }

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.lastX
    const dy = e.clientY - dragRef.current.lastY
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragRef.current.moved = true
    rotRef.current.ry += dx * 0.008
    rotRef.current.rx += dy * 0.008
    velRef.current = { vx: dy * 0.002, vy: dx * 0.002 }
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
  }

  const handlePointerUp = (e) => {
    const wasMoved = dragRef.current.moved
    dragRef.current.active = false
    if (wasMoved || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const cx = e.clientX - rect.left
    const cy = e.clientY - rect.top
    let hit = null
    let minD = 26
    projectedRef.current.forEach((p) => {
      const d = Math.hypot(p.x - cx, p.y - cy)
      if (d < minD) {
        minD = d
        hit = p.node.id
      }
    })
    if (hit) setSelectedId(hit)
  }

  const scene = SCENES[sceneKey]
  const activeNode = scene.nodes.find((n) => n.id === selectedId) || scene.nodes[0]

  return (
    <section id="solarpunk-3d" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[#D98A1C]" />
              <span className="font-mono text-xs font-semibold tracking-wider text-[#167C80] uppercase">
                Interactive 3D Systems Lab
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#14241B] sm:text-4xl">
              Explore My Interdisciplinary Stack in 3D
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4A5D52] sm:text-base">
              Drag to orbit the 3D topology, switch domains, and click any node to inspect how molecular informatics, neural architectures, and climate engineering connect.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.values(SCENES).map((s) => {
              const active = s.id === sceneKey
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSceneKey(s.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#1B6B4A] text-white shadow-xs'
                      : 'border border-[#C9DEC4] bg-white text-[#344A3D] hover:border-[#1B6B4A] hover:bg-[#EDF5EC]'
                  }`}
                >
                  {s.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* 3D Interactive Canvas Container */}
          <div className="relative overflow-hidden rounded-3xl border border-[#C9DEC4] bg-gradient-to-br from-white via-[#F6FAF3] to-[#E6F3EE] shadow-sm lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#DCEAD7] bg-white/80 px-5 py-3">
              <div>
                <div className="font-mono text-[11px] font-semibold text-[#1B6B4A] uppercase">
                  {scene.tagline}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#4A5D52]">
                  <MousePointerClick className="h-3.5 w-3.5 text-[#D98A1C]" />
                  Drag to rotate · Click any 3D node
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C9DEC4] bg-white px-3 py-1 text-xs font-medium text-[#14241B] hover:border-[#1B6B4A]"
                >
                  {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {autoRotate ? 'Pause' : 'Orbit'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    rotRef.current = { rx: 0.28, ry: 0.45 }
                    setSelectedId(scene.nodes[0].id)
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[#C9DEC4] bg-white px-2.5 py-1 text-xs font-medium text-[#14241B] hover:border-[#1B6B4A]"
                  aria-label="Reset 3D view"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="relative h-[370px] w-full cursor-grab active:cursor-grabbing sm:h-[410px]">
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={() => {
                  dragRef.current.active = false
                }}
                className="block h-full w-full touch-none"
              />
            </div>
          </div>

          {/* Right Inspector Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#C9DEC4] bg-white/95 p-6 shadow-xs lg:col-span-5 sm:p-7">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#9A5E0A] uppercase">
                Active 3D Node Inspector
              </span>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#14241B]">
                {activeNode.label}
              </h3>
              <div className="mt-2 inline-block rounded-full bg-[#FDF3DB] px-3 py-1 font-mono text-xs font-semibold text-[#8C5305]">
                {activeNode.metric}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#3D5246] sm:text-base">
                {activeNode.detail}
              </p>

              <div className="mt-6 border-t border-[#E5EFE0] pt-5">
                <div className="font-mono text-[11px] font-semibold tracking-wider text-[#4A5D52] uppercase">
                  Nodes in {scene.label}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {scene.nodes.map((node) => {
                    const active = node.id === activeNode.id
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                          active
                            ? 'bg-[#14241B] text-white'
                            : 'border border-[#D4E4CE] bg-[#F7FAF5] text-[#2F4639] hover:border-[#1B6B4A]'
                        }`}
                      >
                        {node.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#DCEAD7] bg-[#F6FAF4] p-4 text-xs leading-relaxed text-[#4A5D52]">
              <strong className="font-semibold text-[#1B6B4A]">Domain Summary: </strong>
              {scene.summary}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
