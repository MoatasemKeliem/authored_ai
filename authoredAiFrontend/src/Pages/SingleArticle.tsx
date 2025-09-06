import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { formatContent } from '../utils/FormatContent'
import useArticle from '../hooks/useArticle'
import "../Style/singleArticle.css"

const SingleArticle = () => {
    const { id } = useParams()
    const { article, getArticleById } = useArticle()

    useEffect(() => {
        if (!id) return

        getArticleById(Number(id))
    }, [])

    return (
        <section key={article?.id} className='article-page'>
            <div className='article'>
                <h2 className='title'>{article?.title}</h2>
                <div className='conetnt'>{formatContent(article?.content ?? "Article don't exist")}</div>
                <p><span className='span-desc'>Published: </span>{article?.author?.name || "unknow"}</p>
                <span>{article?.createdAt.slice(0, 10)}</span>
            </div>
        </section>
    )
}

export default SingleArticle
