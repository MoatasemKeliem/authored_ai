import { useEffect } from "react"
import type { Articles } from "../model/ArticlesModel"
import { Link } from "react-router-dom"
import useArticle from "../hooks/useArticle"
import "../Style/articles.css"

const Articles = () => {
    const { articles, getArticles } = useArticle()

    useEffect(() => {
        getArticles()
    }, [])

    return (
        <div id="article-page">

            <Link to={`/create-article`} className="button-to-create"><button>Create Article</button></Link>
            <section className="allArticles">
                {
                    articles.map((article) => {
                        return (
                            <div key={article.id} className="singleArticle">
                                <h2>{article.title}</h2>
                                <span>{article.content.slice(0, 200)}...</span>
                                <p>{article.author?.name}</p>
                                <p><span className="span-desc">Published:</span> {article.createdAt.slice(0, 10)}</p>
                                <Link to={`/single-article/${article.id}`}><button>Read More</button></Link>
                            </div>
                        )
                    })
                }</section>
        </div>
    )
}

export default Articles
