import { remark } from "remark"
import html from "remark-html"

export async function parseMarkdown(content) {
  const processed = await remark()
    .use(html)
    .process(content)

  return processed.toString()
}