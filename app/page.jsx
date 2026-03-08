"use client";

import { motion } from "framer-motion";
import CanvasToolbar from "@/components/CanvasToolbar";
import { useState } from "react";

export default function Home() {
  const saveContent = (key, value) => {
    localStorage.setItem(key, value);
  };

  const loadContent = (key, defaultValue) => {
    const saved = localStorage.getItem(key);
    return saved ? saved : defaultValue;
  };

  const [mode, setMode] = useState("edit");
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const undo = () => {
    console.log("Undo clicado");
  };

  const redo = () => {
    console.log("Redo clicado");
  };

  const addNode = (type) => {
    console.log("Adicionar:", type);
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#e2e8f0",
        display: "flex",
        flexDirection: "column",
        position: "relative", // IMPORTANTE para o toolbar
      }}
    >

      <CanvasToolbar
        setMode={setMode}
        undo={undo}
        redo={redo}
        addNode={addNode}
      />

      {/* HEADER */}
      <header
        style={{
          height: 70,
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px",
          background: "#020617",
        }}
      >
        <h2
          contentEditable
          suppressContentEditableWarning
          className="edit-box"
          onBlur={(e) => saveContent("header_titulo", e.target.innerText)}
          style={{ fontSize: 20 }}
        >
          {loadContent("header_titulo", "📚 Wiki Omani")}
        </h2>

        <nav style={{ display: "flex", gap: 20, fontSize: 14 }}>
          <span
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("nav1", e.target.innerText)}
          >
            {loadContent("nav1", "Emoções")}
          </span>

          <span
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("nav2", e.target.innerText)}
          >
            {loadContent("nav2", "Psicologia")}
          </span>

          <span
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("nav3", e.target.innerText)}
          >
            {loadContent("nav3", "Relações")}
          </span>
        </nav>
      </header>

      {/* CONTAINER */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "220px 1fr 320px",
          gap: 40,
          maxWidth: 1400,
          width: "100%",
          margin: "40px auto",
          padding: "0 20px",
        }}
      >
        
        {/* SIDEBAR */}
        <aside
          style={{
            position: "sticky",
            top: 100,
            height: "fit-content",
            fontSize: 14,
            opacity: 0.8,
          }}
        >
          <h4
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("sidebar_titulo", e.target.innerText)}
            style={{ marginBottom: 10 }}
          >
            {loadContent("sidebar_titulo", "Conteúdo")}
          </h4>

          <ul style={{ paddingLeft: 15, lineHeight: 2 }}>
            <li
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("side1", e.target.innerText)}
            >
              {loadContent("side1", "Descrição")}
            </li>

            <li
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("side2", e.target.innerText)}
            >
              {loadContent("side2", "Características")}
            </li>

            <li
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("side3", e.target.innerText)}
            >
              {loadContent("side3", "Capacidade emocional")}
            </li>
          </ul>
        </aside>

        {/* CONTEÚDO */}
        <motion.article
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ lineHeight: 1.7 }}
        >
          <div
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("breadcrumb", e.target.innerText)}
            style={{
              fontSize: 13,
              opacity: 0.6,
              marginBottom: 10,
            }}
          >
            {loadContent(
              "breadcrumb",
              "Emoções / Psicologia / Estados Mentais",
            )}
          </div>

          <h1
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("titulo", e.target.innerText)}
            style={{
              fontSize: 42,
              marginBottom: 20,
            }}
          >
            {loadContent("titulo", "Ansiedade")}
          </h1>

          <p
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("intro", e.target.innerText)}
          >
            {loadContent(
              "intro",
              "A ansiedade é uma resposta emocional natural do ser humano diante de situações percebidas como ameaçadoras ou incertas.",
            )}
          </p>

          <hr style={{ margin: "30px 0", opacity: 0.1 }} />

          <h2
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("desc_titulo", e.target.innerText)}
          >
            {loadContent("desc_titulo", "Descrição")}
          </h2>

          <p
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("desc1", e.target.innerText)}
          >
            {loadContent(
              "desc1",
              "A ansiedade pode se manifestar através de pensamentos acelerados, tensão física e sensação de alerta constante.",
            )}
          </p>

          <p
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("desc2", e.target.innerText)}
          >
            {loadContent(
              "desc2",
              "Em níveis moderados ela é saudável, pois ajuda na adaptação e preparação para desafios.",
            )}
          </p>

          <h2
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("carac_titulo", e.target.innerText)}
            style={{ marginTop: 30 }}
          >
            {loadContent("carac_titulo", "Características")}
          </h2>

          <ul style={{ paddingLeft: 20 }}>
            <li
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("carac1", e.target.innerText)}
            >
              {loadContent("carac1", "Preocupação excessiva")}
            </li>

            <li
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("carac2", e.target.innerText)}
            >
              {loadContent("carac2", "Dificuldade de concentração")}
            </li>

            <li
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("carac3", e.target.innerText)}
            >
              {loadContent("carac3", "Tensão muscular")}
            </li>

            <li
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("carac4", e.target.innerText)}
            >
              {loadContent("carac4", "Hipervigilância")}
            </li>
          </ul>

          <h2
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("cap_titulo", e.target.innerText)}
            style={{ marginTop: 30 }}
          >
            {loadContent("cap_titulo", "Capacidade emocional")}
          </h2>

          <p
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("cap_texto", e.target.innerText)}
          >
            {loadContent(
              "cap_texto",
              "A ansiedade também pode funcionar como um mecanismo de autoproteção. Ela sinaliza possíveis riscos e prepara o corpo para reagir rapidamente.",
            )}
          </p>
        </motion.article>

        {/* INFOBOX */}
        <aside
          style={{
            background: "#111827",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.05)",
            height: "fit-content",
            overflow: "hidden",
          }}
        >
          <div
            contentEditable
            suppressContentEditableWarning
            className="edit-box"
            onBlur={(e) => saveContent("info_titulo", e.target.innerText)}
            style={{
              background: "#1f2937",
              padding: 15,
              fontWeight: 600,
            }}
          >
            {loadContent("info_titulo", "Informação")}
          </div>

          <div style={{ padding: 15 }}>
            <img
              src="https://placehold.co/400x220"
              style={{
                width: "100%",
                borderRadius: 6,
                marginBottom: 10,
              }}
            />

            <p
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("img_desc", e.target.innerText)}
              style={{ fontSize: 13, opacity: 0.6 }}
            >
              {loadContent("img_desc", "Representação simbólica da ansiedade.")}
            </p>

            <hr style={{ margin: "15px 0", opacity: 0.1 }} />

            <p
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("categoria", e.target.innerText)}
            >
              {loadContent("categoria", "Categoria: Emoção")}
            </p>

            <p
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("tipo", e.target.innerText)}
            >
              {loadContent("tipo", "Tipo: Estado mental")}
            </p>

            <p
              contentEditable
              suppressContentEditableWarning
              className="edit-box"
              onBlur={(e) => saveContent("influencia", e.target.innerText)}
            >
              {loadContent("influencia", "Influência: Psicológica")}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
