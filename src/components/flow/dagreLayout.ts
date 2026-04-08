import type { Edge, Node } from "@xyflow/react";

const NODE_WIDTH = 200;
const COL_GAP = 520;
const CANVAS_HEIGHT = 2400;
const MIN_ROW_STEP = 56;

type NodeType = "technology" | "article" | "area";

const COLUMN_ORDER: NodeType[] = ["technology", "article", "area"];

/**
 * 3-column layout: technology | article | area.
 * Within each column, nodes are sorted by connection count (descending),
 * then alternated above/below the centerline so the densest nodes sit
 * in the middle of the canvas.
 */
export function layoutByType<N extends Node, E extends Edge>(
  nodes: N[],
  edges: E[],
): { nodes: N[]; edges: E[] } {
  const degree = new Map<string, number>();
  for (const e of edges) {
    degree.set(e.source, (degree.get(e.source) ?? 0) + 1);
    degree.set(e.target, (degree.get(e.target) ?? 0) + 1);
  }

  const buckets: Record<NodeType, N[]> = {
    technology: [],
    article: [],
    area: [],
  };
  for (const n of nodes) {
    const t = ((n.data as { type?: string } | undefined)?.type ?? "technology") as NodeType;
    (buckets[t] ?? buckets.technology).push(n);
  }
  for (const t of COLUMN_ORDER) {
    buckets[t].sort((a, b) => (degree.get(b.id) ?? 0) - (degree.get(a.id) ?? 0));
  }

  const positioned: N[] = [];
  COLUMN_ORDER.forEach((type, colIdx) => {
    const list = buckets[type];
    const colX = colIdx * COL_GAP;
    const count = list.length;

    // each column spans the same canvas height; tech (many nodes) gets
    // tight rows, areas (few nodes) get widely spaced rows.
    const step = count > 1 ? Math.max(MIN_ROW_STEP, CANVAS_HEIGHT / (count - 1)) : 0;
    const totalHeight = step * (count - 1);
    const startY = -totalHeight / 2;

    // interleave: highest-degree nodes near the center
    const ordered: N[] = new Array(count);
    let top = Math.floor(count / 2) - 1;
    let bottom = Math.floor(count / 2);
    list.forEach((node, i) => {
      if (i % 2 === 0) {
        ordered[bottom++] = node;
      } else {
        ordered[top--] = node;
      }
    });

    ordered.forEach((node, i) => {
      positioned.push({
        ...node,
        position: { x: colX, y: startY + i * step },
        sourcePosition: "right",
        targetPosition: "left",
      } as N);
    });
  });

  return { nodes: positioned, edges };
}

export const NODE_PIXEL_WIDTH = NODE_WIDTH;
