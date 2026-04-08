# 🔗 React Flow - Guia de Uso

## Arquivo: `reactflow_data.json`

Este arquivo contém todos os nós (nodes) e conexões (edges) necessários para renderizar o grafo de tecnologias, artigos e áreas de AIA no React Flow.

## 📊 Estrutura de Dados

### Nodes (Nós)

Existem **3 tipos de nós**:

#### 1. **Tecnologia** (Azul)
```json
{
  "id": "tech_1",
  "data": {
    "label": "AAE",
    "type": "technology",
    "description": "",
    "explanationWeb": "",
    "articlesCount": 1
  },
  "position": {"x": 0, "y": 0},
  "type": "default",
  "style": {
    "background": "#3b82f6",
    "color": "#ffffff",
    "border": "2px solid #1e40af",
    "borderRadius": "8px",
    "padding": "10px",
    "fontSize": "12px",
    "fontWeight": "bold"
  }
}
```

**Cores**: Azul (#3b82f6)  
**Quantidade**: 76 nós  
**Dados inclusos**: Nome, descrição, explicação web, contagem de artigos

#### 2. **Artigo** (Verde)
```json
{
  "id": "artigo_29",
  "data": {
    "label": "Ferramentas Tecnológicas para Desenvolvi...",
    "fullTitle": "Ferramentas Tecnológicas para Desenvolvimento Sustentável",
    "type": "article",
    "reference": "Omwoma et al., 2017",
    "application": "Aceleração de agendas de desenvolvimento sustentável",
    "context": "Minimização de impactos negativos em projetos",
    "description": "",
    "explanationWeb": "",
    "areasCount": 1
  },
  "position": {"x": 0, "y": 0},
  "type": "default",
  "style": {
    "background": "#10b981",
    "color": "#ffffff",
    "border": "2px solid #047857",
    "borderRadius": "8px",
    "padding": "10px",
    "fontSize": "11px",
    "fontWeight": "bold",
    "maxWidth": "150px",
    "textAlign": "center"
  }
}
```

**Cores**: Verde (#10b981)  
**Quantidade**: 32 nós  
**Dados inclusos**: Título completo, referência, aplicação, contexto, descrição, explicação web, contagem de áreas

#### 3. **Área de AIA** (Âmbar/Laranja)
```json
{
  "id": "area_análise_preditiva",
  "data": {
    "label": "Análise Preditiva",
    "type": "area",
    "description": "",
    "explanationWeb": ""
  },
  "position": {"x": 0, "y": 0},
  "type": "default",
  "style": {
    "background": "#f59e0b",
    "color": "#ffffff",
    "border": "2px solid #d97706",
    "borderRadius": "8px",
    "padding": "10px",
    "fontSize": "12px",
    "fontWeight": "bold"
  }
}
```

**Cores**: Âmbar (#f59e0b)  
**Quantidade**: 5 nós  
**Dados inclusos**: Nome, descrição, explicação web

### Edges (Conexões)

Existem **2 tipos de conexões**:

#### 1. **Tecnologia → Artigo** (Azul)
```json
{
  "id": "edge_tech_1_to_artigo_29",
  "source": "tech_1",
  "target": "artigo_29",
  "animated": false,
  "style": {
    "stroke": "#3b82f6",
    "strokeWidth": 2
  }
}
```

**Cor**: Azul (#3b82f6)  
**Quantidade**: 85 edges  
**Significado**: Qual tecnologia é usada em qual artigo

#### 2. **Artigo → Área** (Verde)
```json
{
  "id": "edge_artigo_29_to_area_análise_preditiva",
  "source": "artigo_29",
  "target": "area_análise_preditiva",
  "animated": false,
  "style": {
    "stroke": "#10b981",
    "strokeWidth": 2
  }
}
```

**Cor**: Verde (#10b981)  
**Quantidade**: 85 edges  
**Significado**: Qual artigo pertence a qual área de AIA

## 📈 Resumo de Dados

| Tipo | Quantidade |
|------|-----------|
| Nodes Tecnologia | 76 |
| Nodes Artigo | 32 |
| Nodes Área | 5 |
| **Total de Nodes** | **113** |
| Edges Tech→Art | 85 |
| Edges Art→Area | 85 |
| **Total de Edges** | **170** |

## 🚀 Como Usar no React Flow

### Instalação

```bash
npm install reactflow
```

### Componente Básico

```jsx
import React, { useCallback } from 'react';
import ReactFlow, { 
  addEdge, 
  Connection, 
  useNodesState, 
  useEdgesState 
} from 'reactflow';
import 'reactflow/dist/style.css';
import reactflowData from './reactflow_data.json';

export default function FlowComponent() {
  const [nodes, setNodes, onNodesChange] = useNodesState(reactflowData.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(reactflowData.edges);

  const onConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      />
    </div>
  );
}
```

### Componente com Layout Automático

```jsx
import React, { useEffect } from 'react';
import ReactFlow, { 
  useNodesState, 
  useEdgesState,
  useReactFlow
} from 'reactflow';
import { useLayoutedElements } from './useLayoutedElements';
import reactflowData from './reactflow_data.json';

export default function FlowComponent() {
  const { getNodes, getEdges, setCenter } = useReactFlow();
  const { nodes: layoutedNodes, edges: layoutedEdges } = useLayoutedElements(
    reactflowData.nodes,
    reactflowData.edges
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);

  useEffect(() => {
    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
  }, [layoutedNodes, layoutedEdges, setNodes, setEdges]);

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      />
    </div>
  );
}
```

### Hook para Layout Hierárquico (Dagre)

```jsx
import { useCallback } from 'react';
import dagre from 'dagre';

const dagreGraph = new dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}));

export const useLayoutedElements = (nodes, edges, direction = 'TB') => {
  const nodeWidth = 172;
  const nodeHeight = 36;

  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};
```

## 🎨 Personalizações Sugeridas

### 1. Nós Customizados

```jsx
import { Handle, Position } from 'reactflow';

function TechnologyNode({ data }) {
  return (
    <div className="technology-node">
      <div className="node-label">{data.label}</div>
      <div className="node-meta">
        {data.articlesCount} artigos
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

function ArticleNode({ data }) {
  return (
    <div className="article-node">
      <div className="node-label">{data.label}</div>
      <div className="node-reference">{data.reference}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

const nodeTypes = {
  technology: TechnologyNode,
  article: ArticleNode,
};
```

### 2. Filtros por Tipo

```jsx
const handleFilterByType = (type) => {
  const filteredNodes = reactflowData.nodes.filter(
    (node) => node.data.type === type || type === 'all'
  );
  const filteredEdges = reactflowData.edges.filter(
    (edge) => {
      const sourceNode = reactflowData.nodes.find((n) => n.id === edge.source);
      const targetNode = reactflowData.nodes.find((n) => n.id === edge.target);
      return (
        filteredNodes.includes(sourceNode) &&
        filteredNodes.includes(targetNode)
      );
    }
  );
  setNodes(filteredNodes);
  setEdges(filteredEdges);
};
```

### 3. Busca por Nome

```jsx
const handleSearch = (searchTerm) => {
  const filteredNodes = reactflowData.nodes.filter((node) =>
    node.data.label.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const nodeIds = new Set(filteredNodes.map((n) => n.id));
  
  const filteredEdges = reactflowData.edges.filter(
    (edge) => nodeIds.has(edge.source) && nodeIds.has(edge.target)
  );
  
  setNodes(filteredNodes);
  setEdges(filteredEdges);
};
```

## 📋 Estrutura de Pastas Recomendada

```
src/
├── components/
│   ├── Flow.jsx
│   ├── nodes/
│   │   ├── TechnologyNode.jsx
│   │   ├── ArticleNode.jsx
│   │   └── AreaNode.jsx
│   └── hooks/
│       └── useLayoutedElements.js
├── data/
│   └── reactflow_data.json
└── App.jsx
```

## 🔧 Dicas de Performance

1. **Use virtualization** para grandes grafos
2. **Implemente lazy loading** de dados
3. **Otimize renders** com React.memo
4. **Use web workers** para cálculos de layout
5. **Implemente paginação** se necessário

## 🎯 Integração com Agentes de IA

Os agentes podem:

1. **Atualizar descrições e explicações** dos nós
2. **Adicionar novos nós** dinamicamente
3. **Criar novas conexões** entre elementos
4. **Gerar insights** sobre o grafo
5. **Sugerir relacionamentos** não óbvios

---

**Versão**: 1.0  
**Última atualização**: 2026-04-08
