"use client"

import { motion } from "framer-motion"

export default function WikiCard({ title, description }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{
        padding: 20,
        borderRadius: 12,
        background: "#1f1f1f",
        color: "white",
        cursor: "pointer"
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  )
}