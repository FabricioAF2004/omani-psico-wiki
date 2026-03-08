import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="navbar">

      <Link href="/" className="logo">
        Omani Psico
      </Link>

      <div className="nav-links">
        <Link href="/mapa">Mapa</Link>
        <Link href="/sobre">Sobre</Link>
        <Link href="/contato">Contato</Link>
      </div>

    </nav>
  )
}