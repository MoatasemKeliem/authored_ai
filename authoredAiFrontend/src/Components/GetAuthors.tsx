import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import useArticle from '../hooks/useArticle'
import "../Style/authors.css"

const GetAuthors = () => {
    const { getAllAuthors, authors } = useArticle()

    useEffect(() => {
        getAllAuthors()

    }, [])


    return (
        <section className='author-page'>
            <h2 className='title'>Authors</h2>
            {
                authors ?
                    authors.map((author) => {
                        return (
                            <div key={author.id} className='author'>
                                <h3><span>Name: </span>{author.name}</h3>
                                <Link to={`/articles/author/${author.id}`}><button>View author's articles</button></Link>

                            </div>
                        )

                    })
                    : <h2>There is no authors</h2>
            }
        </section>
    )
}

export default GetAuthors
