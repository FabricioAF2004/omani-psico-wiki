export default function ArticleLayout({ title, children }) {
  return (
    <article className="article">

      <h1>{title}</h1>

      <div className="article-content">
        {children}
      </div>

    </article>
  )
}