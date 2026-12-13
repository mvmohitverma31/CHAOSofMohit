import type { CSSProperties } from 'react';
import {
  BevelledBlock3D,
  Connector3D,
  DataSculpture,
  FloatingLabel,
  Sphere3D,
  type SculptureTone,
} from './Primitives3D';

const DNA_RUNGS = [0, 1, 2, 3, 4, 5] as const;

const BST_NODES: readonly {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly size: number;
  readonly tone: SculptureTone;
  readonly seqClass: string;
}[] = [
  { id: 'r', x: 50, y: 14, z: 18, size: 22, tone: 'blue', seqClass: 'bst-seq--root' },
  { id: 'l', x: 26, y: 46, z: 10, size: 18, tone: 'lavender', seqClass: 'bst-seq--left' },
  { id: 'ri', x: 74, y: 46, z: 10, size: 18, tone: 'orange', seqClass: 'bst-seq--right' },
  { id: 'll', x: 14, y: 80, z: 4, size: 14, tone: 'lime', seqClass: 'bst-seq--leaf' },
  { id: 'lr', x: 38, y: 80, z: 14, size: 14, tone: 'coral', seqClass: '' },
  { id: 'rl', x: 62, y: 80, z: 14, size: 14, tone: 'blue', seqClass: '' },
  { id: 'rr', x: 86, y: 80, z: 4, size: 14, tone: 'lavender', seqClass: 'bst-seq--rleaf' },
];

const STACK_LAYERS: readonly { readonly tone: SculptureTone; readonly cls: string }[] = [
  { tone: 'orange', cls: 'stack-layer--top' },
  { tone: 'lime', cls: 'stack-layer--second' },
  { tone: 'lavender', cls: '' },
  { tone: 'coral', cls: '' },
  { tone: 'blue', cls: '' },
];

const QUEUE_TONES: readonly SculptureTone[] = ['blue', 'orange', 'lime', 'lavender', 'coral'];

const LIST_BEADS: readonly { readonly tone: SculptureTone; readonly size: number; readonly idx: number }[] = [
  { tone: 'blue', size: 17, idx: 0 },
  { tone: 'lavender', size: 19, idx: 1 },
  { tone: 'orange', size: 21, idx: 2 },
  { tone: 'lime', size: 19, idx: 3 },
  { tone: 'coral', size: 17, idx: 4 },
];

const DICT_PAIRS = [
  { k: '"name"', v: '"Mohit"', cls: 'dict-pair--1' },
  { k: '"focus"', v: '"AI/ML"', cls: 'dict-pair--2' },
  { k: '"stack"', v: '"Python"', cls: 'dict-pair--3' },
] as const;

export function DataSculptureField() {
  return (
    <section className="sculpture-field" aria-label="Floating Python and Data Structure 3D Sculptures">
      {/* OBJECT 1 — DNA DOUBLE HELIX */}
      <DataSculpture ariaLabel="3D DNA Double Helix sculpture" className="sculpture--dna">
        <div className="dna-stage">
          <div className="dna-rotor">
            {DNA_RUNGS.map((idx) => (
              <div
                key={idx}
                className="dna-rung"
                style={{ '--rung-i': idx } as CSSProperties}
              >
                <Sphere3D tone="blue" size={14} className="dna-bead dna-bead--left" />
                <span className={`dna-bar ${idx % 2 === 0 ? 'dna-bar--orange' : 'dna-bar--lime'}`} />
                <Sphere3D tone="lavender" size={14} className="dna-bead dna-bead--right" />
              </div>
            ))}
          </div>
        </div>
        <FloatingLabel identifier="DNA / COMPUTATIONAL STRUCTURE" />
      </DataSculpture>

      {/* OBJECT 5 — PYTHON LIST & LINKED NODES */}
      <DataSculpture ariaLabel="3D Python List and Linked Nodes sculpture" className="sculpture--list">
        <div className="list-chain">
          {LIST_BEADS.map((bead, i) => (
            <div
              key={bead.idx}
              className={`list-node list-node--${i}`}
              style={{ '--node-i': i } as CSSProperties}
            >
              <Sphere3D tone={bead.tone} size={bead.size} className="list-bead" />
              {i < LIST_BEADS.length - 1 ? <Connector3D className="list-rod" /> : null}
            </div>
          ))}
        </div>
        <FloatingLabel
          identifier="PYTHON / LIST"
          code={
            <>
              <span className="tok-param">items</span> = [3, 7, 12, 18]
            </>
          }
        />
      </DataSculpture>

      {/* OBJECT 2 — BINARY SEARCH TREE */}
      <DataSculpture ariaLabel="3D Binary Search Tree sculpture" className="sculpture--bst">
        <div className="bst-stage">
          {/* 3D connecting rods behind spheres */}
          <span className="bst-rod bst-rod--rl" aria-hidden="true" />
          <span className="bst-rod bst-rod--rr" aria-hidden="true" />
          <span className="bst-rod bst-rod--lll" aria-hidden="true" />
          <span className="bst-rod bst-rod--llr" aria-hidden="true" />
          <span className="bst-rod bst-rod--rrl" aria-hidden="true" />
          <span className="bst-rod bst-rod--rrr" aria-hidden="true" />

          {BST_NODES.map((node) => (
            <div
              key={node.id}
              className={`bst-node-wrap ${node.seqClass}`}
              style={
                {
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: `translate(-50%, -50%) translateZ(${node.z}px)`,
                } as CSSProperties
              }
            >
              <Sphere3D tone={node.tone} size={node.size} />
            </div>
          ))}

          <span className="bst-tag bst-tag--low mono">LOW</span>
          <span className="bst-tag bst-tag--mid mono">MID</span>
          <span className="bst-tag bst-tag--high mono">HIGH</span>
        </div>
        <FloatingLabel
          identifier="DSA / BINARY SEARCH"
          code={
            <>
              <span className="tok-param">mid</span> = (low + high) // 2
            </>
          }
        />
      </DataSculpture>

      {/* OBJECT 3 — PYTHON STACK */}
      <DataSculpture ariaLabel="3D Python Stack sculpture" className="sculpture--stack">
        <div className="stack-stage">
          {STACK_LAYERS.map((layer, idx) => (
            <div
              key={idx}
              className={`stack-slot ${layer.cls}`}
              style={{ '--stack-i': idx } as CSSProperties}
            >
              <BevelledBlock3D tone={layer.tone} />
            </div>
          ))}
        </div>
        <FloatingLabel
          identifier="PYTHON / STACK"
          code={
            <>
              <span className="tok-param">stack</span>.<span className="tok-fn">append</span>(x) ·{' '}
              <span className="tok-fn">pop</span>()
            </>
          }
        />
      </DataSculpture>

      {/* OBJECT 4 — PYTHON QUEUE */}
      <DataSculpture ariaLabel="3D Python Queue sculpture" className="sculpture--queue">
        <div className="queue-stage">
          {QUEUE_TONES.map((tone, idx) => (
            <div
              key={tone}
              className={`queue-capsule queue-capsule--${tone}`}
              style={{ '--q-i': idx } as CSSProperties}
            />
          ))}
        </div>
        <FloatingLabel
          identifier="PYTHON / QUEUE"
          code={
            <>
              <span className="tok-fn">enqueue</span>(x) · <span className="tok-param">queue</span>.
              <span className="tok-fn">pop</span>(0)
            </>
          }
        />
      </DataSculpture>

      {/* OBJECT 6 — PYTHON DICTIONARY */}
      <DataSculpture ariaLabel="3D Python Dictionary sculpture" className="sculpture--dict">
        <div className="dict-stage">
          {DICT_PAIRS.map((pair) => (
            <div key={pair.k} className={`dict-pair ${pair.cls}`}>
              <span className="dict-key mono">{pair.k}</span>
              <span className="dict-colon mono">:</span>
              <span className="dict-val mono">{pair.v}</span>
            </div>
          ))}
        </div>
        <FloatingLabel
          identifier="PYTHON / DICTIONARY"
          code={
            <>
              <span className="tok-param">profile</span> = {'{"name": "Mohit", "focus": "AI/ML"}'}
            </>
          }
        />
      </DataSculpture>
    </section>
  );
}
