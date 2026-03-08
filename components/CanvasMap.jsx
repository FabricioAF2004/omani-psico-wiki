"use client";

import ReactFlow, { useNodesState, useEdgesState } from "reactflow";

import "reactflow/dist/style.css";

import { motion } from "framer-motion";
import { useState } from "react";
import CanvasToolbar from "./CanvasToolbar";

const initialNodes = [
  {
    id: "1",
    position: { x: 250, y: 5 },
    data: { label: "Ansiedade" },
  },
  {
    id: "2",
    position: { x: 100, y: 100 },
    data: { label: "Autoestima" },
  },
];

const initialEdges = [];

export default function CanvasMap() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);

  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const [mode, setMode] = useState("view");

  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  function saveHistory(newNodes) {
    setHistory((h) => [...h, nodes]);
    setFuture([]);
    setNodes(newNodes);
  }

  function undo() {
    if (history.length === 0) return;

    const previous = history[history.length - 1];

    setFuture((f) => [nodes, ...f]);
    setHistory((h) => h.slice(0, -1));

    setNodes(previous);
  }

  function redo() {
    if (future.length === 0) return;

    const next = future[0];

    setHistory((h) => [...h, nodes]);
    setFuture((f) => f.slice(1));

    setNodes(next);
  }

  function addNode() {
    const newNode = {
      id: (nodes.length + 1).toString(),
      position: {
        x: 250,
        y: 150,
      },
      data: { label: "Novo Tema" },
    };

    saveHistory([...nodes, newNode]);
  }

  function handlePaneClick(event) {
    if (mode !== "edit") return;

    const newNode = {
      id: (nodes.length + 1).toString(),
      position: {
        x: event.clientX - 200,
        y: event.clientY - 100,
      },
      data: { label: "Novo Tema" },
    };

    saveHistory([...nodes, newNode]);
  }

  function handleNodeClick(event, node) {
    if (mode === "erase") {
      const filtered = nodes.filter((n) => n.id !== node.id);

      saveHistory(filtered);
    }
  }

  function addNode(type = "Novo Tema") {
    const newNode = {
      id: (nodes.length + 1).toString(),
      position: {
        x: 250,
        y: 150,
      },
      data: { label: type },
    };

    saveHistory([...nodes, newNode]);
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{
        height: "600px",
        position: "relative",
      }}
    >
      <CanvasToolbar
        setMode={setMode}
        undo={undo}
        redo={redo}
        addNode={addNode}
      />

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        nodesDraggable={mode === "edit"}
        elementsSelectable={mode === "edit"}
      />
    </motion.div>
  );
}
