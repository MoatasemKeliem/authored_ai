import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { formatContent } from "../utils/FormatContent"
import useArticle from "../hooks/useArticle"
import "../Style/authorArticle.css"

const ArticleByAuthor = () => {
    const { getArticlesByAuthor, authorArticle } = useArticle()
    const { id } = useParams()

    useEffect(() => {
        if (!id) return

        getArticlesByAuthor(Number(id))
    }, [])

    const numberOfArticles = authorArticle && authorArticle.length > 1 ? authorArticle.length : 0

    console.log(numberOfArticles)

    return (
        <div id="author-articles-page">
            <h2>This author has {numberOfArticles} articles</h2>
            <section className="allArticles-section">
                {
                    authorArticle ?
                        authorArticle.map((article) => {
                            return (
                                <div key={article.id} className="singleArticles">
                                    <h2>{article.title}</h2>
                                    <p><span>Authored by: </span>{article.author?.name}</p>
                                    <div>{formatContent(article.content)}</div>
                                    <p> <span>Published: </span>{article.createdAt.slice(0, 10)}</p>

                                </div>
                            )
                        })
                        : <h3>This author has no articles</h3>
                }
            </section>
        </div>
    )
}

export default ArticleByAuthor
