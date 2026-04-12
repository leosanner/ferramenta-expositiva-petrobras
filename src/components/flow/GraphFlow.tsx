"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import rawData from "../../../data/reactflow_data.json";
import { layoutByType, NODE_PIXEL_WIDTH } from "./dagreLayout";
import NodeDetailCard from "./NodeDetailCard";

type RawNode = (typeof rawData.nodes)[number];
type RawEdge = (typeof rawData.edges)[number];

const PALETTE = {
  technology: {
    background: "#008545",
    color: "#f4f1e8",
    border: "2px solid #0a2a1f",
  },
  article: {
    background: "#ffd400",
    color: "#0a2a1f",
    border: "2px solid #0a2a1f",
  },
  area: {
    background: "#0047a3",
    color: "#f4f1e8",
    border: "2px solid #0a2a1f",
  },
} as const;

const EDGE_COLOR: Record<string, string> = {
  technology: "#008545",
  article: "#0047a3",
};

function styleNode(node: RawNode): Node {
  const type = (node.data as { type: string }).type as keyof typeof PALETTE;
  const palette = PALETTE[type] ?? PALETTE.technology;
  return {
    ...node,
    type: "default",
    style: {
      ...palette,
      borderRadius: 6,
      padding: "8px 12px",
      fontSize: 11,
      fontWeight: 600,
      width: NODE_PIXEL_WIDTH,
      textAlign: "center",
      cursor: "pointer",
    },
  } as Node;
}

function styleEdge(edge: RawEdge, nodeTypeById: Map<string, string>): Edge {
  const sourceType = nodeTypeById.get(edge.source) ?? "technology";
  const stroke = EDGE_COLOR[sourceType] ?? "#0a2a1f";
  return {
    ...edge,
    type: "smoothstep",
    style: { stroke, strokeWidth: 1.25, strokeOpacity: 0.55 },
  } as Edge;
}

const { initialNodes, initialEdges } = (() => {
  const nodeTypeById = new Map<string, string>(
    rawData.nodes.map((n) => [n.id, (n.data as { type: string }).type]),
  );
  const seenNodes = new Set<string>();
  const styledNodes = rawData.nodes
    .filter((n) => (seenNodes.has(n.id) ? false : seenNodes.add(n.id)))
    .map(styleNode);
  const seen = new Set<string>();
  const styledEdges = rawData.edges
    .filter((e) => (seen.has(e.id) ? false : seen.add(e.id)))
    .map((e) => styleEdge(e, nodeTypeById));
  const laid = layoutByType(styledNodes, styledEdges);
  return { initialNodes: laid.nodes, initialEdges: laid.edges };
})();

function GraphFlowInner({
  isFullscreen,
  selectedNode,
  onNodeClick,
  onCloseCard,
}: {
  isFullscreen: boolean;
  selectedNode: Node | null;
  onNodeClick: (event: React.MouseEvent, node: Node) => void;
  onCloseCard: () => void;
}) {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);
  const { fitView } = useReactFlow();

  useEffect(() => {
    const timer = setTimeout(() => fitView({ padding: 0.08 }), 50);
    return () => clearTimeout(timer);
  }, [isFullscreen, fitView]);

  return (
    <>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onCloseCard}
        fitView
        fitViewOptions={{ padding: 0.08 }}
        proOptions={{ hideAttribution: true }}
        minZoom={0.15}
        maxZoom={2.5}
        nodesDraggable
        panOnScroll
        defaultEdgeOptions={{ type: "smoothstep" }}
      >
        <Background color="#0a2a1f" gap={24} size={1} />
        <Controls showInteractive={false} />
        <MiniMap
          pannable
          zoomable
          nodeColor={(n) => {
            const t =
              (n.data as { type?: string } | undefined)?.type ?? "technology";
            return PALETTE[t as keyof typeof PALETTE]?.background ?? "#008545";
          }}
          maskColor="rgba(10, 42, 31, 0.1)"
        />
      </ReactFlow>
      {selectedNode && (
        <NodeDetailCard node={selectedNode} onClose={onCloseCard} />
      )}
    </>
  );
}

export default function GraphFlow() {
  const [mounted, setMounted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Escape to close fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isFullscreen]);

  // Lock body scroll in fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFullscreen]);

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setSelectedNode(node);
    },
    [],
  );

  const handleCloseCard = useCallback(() => {
    setSelectedNode(null);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-widest text-[#0a2a1f]/60">
        Carregando grafo…
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 bg-[#f4f1e8]"
          : "relative h-full w-full"
      }
    >
      {/* Fullscreen toggle */}
      <button
        type="button"
        onClick={() => {
          setIsFullscreen((v) => !v);
          setSelectedNode(null);
        }}
        className="absolute left-4 top-4 z-10 rounded-sm border-2 border-[#0a2a1f] bg-[#ffd400] px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-[#0a2a1f] shadow-[4px_4px_0_0_#0a2a1f] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#0a2a1f]"
      >
        {isFullscreen ? "Fechar" : "Expandir"}
      </button>

      <ReactFlowProvider>
        <GraphFlowInner
          isFullscreen={isFullscreen}
          selectedNode={selectedNode}
          onNodeClick={handleNodeClick}
          onCloseCard={handleCloseCard}
        />
      </ReactFlowProvider>
    </div>
  );
}
