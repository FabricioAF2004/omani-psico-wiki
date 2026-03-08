"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export default function CanvasToolbar({
  setMode,
  undo,
  redo,
  addNode
}) {

  const [open, setOpen] = useState(false)
  const [addOptionsOpen, setAddOptionsOpen] = useState(false) // <-- novo estado

  const addOptions = [
    { label: "Texto", action: () => addNode("Texto") },
    { label: "Imagem", action: () => addNode("Imagem") },
    { label: "Link", action: () => addNode("Link") }
  ]

  return (
    <div style={{
      position: "absolute",
      top: 20,
      right: 20,
      zIndex: 10
    }}>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        style={{
          width: 45,
          height: 45,
          borderRadius: 10,
          border: "none",
          cursor: "pointer",
          fontSize: 20,
          background: "#111",
          color: "white"
        }}
      >
        ☰
      </motion.button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginTop: 10,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            background: "#1a1a1a",
            padding: 10,
            borderRadius: 10
          }}
        >

          {/* Botão + que mostra opções */}
          <button className="tool" onClick={() => setAddOptionsOpen(!addOptionsOpen)}>➕</button>

          {addOptionsOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
                background: "#222",
                padding: 5,
                borderRadius: 8
              }}
            >
              {addOptions.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => { opt.action(); setAddOptionsOpen(false) }}
                  style={{
                    background: "#333",
                    border: "none",
                    color: "white",
                    borderRadius: 5,
                    padding: "5px 10px",
                    cursor: "pointer"
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </motion.div>
          )}

          <button className="tool" onClick={() => setMode("edit")}>✏️</button>
          <button className="tool" onClick={() => setMode("erase")}>🧽</button>
          <button className="tool" onClick={undo}>↩️</button>
          <button className="tool" onClick={redo}>↪️</button>

        </motion.div>
      )}
    </div>
  )
}