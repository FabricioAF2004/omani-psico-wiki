import { getArticle } from "../../../lib/getArticles"
import ArticleLayout from "../../../components/ArticleLayout"

export default async function WikiPage({ params }) {

  const article = await getArticle(params.slug)

  return (
    <ArticleLayout title={article.title}>
      <div dangerouslySetInnerHTML={{ __html: article.content }} />
    </ArticleLayout>
  )
}