import { useState, type FormEvent } from 'react'
import useArticle from '../hooks/useArticle'
import type { CreateArticle } from '../model/ArticlesModel'
import { useNavigate } from 'react-router-dom'
import "../Style/createArticle.css"

const AddArticles = () => {
    const { addArticle } = useArticle()
    const [payload, setPayload] = useState<CreateArticle>({ title: "", prompt: "" })
    const navigate = useNavigate()

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (payload) {
            try {
                const newArticle = await addArticle(payload)
                const userFromStorage = localStorage.getItem("user");
                if (userFromStorage) {
                    const user = JSON.parse(userFromStorage);
                    user.articles = [...user.articles, newArticle];
                    localStorage.setItem("user", JSON.stringify(user));
                }
                navigate("/articles")
            } catch (error) {
                console.error("Couldn't add this articel", error)
                throw new Error()
            }

        }
    }

    return (
        <div id='create-articles-page'>
            <form onSubmit={handleSubmit} id='create-article-section'>
                <label htmlFor=""> <h2>Title: </h2><br />
                    <input type="text" name='title' value={payload?.title} onChange={(e) => { setPayload({ ...payload, title: e.target.value }) }} /> <br />
                </label>
                <label htmlFor=""><h2>Describe the article you want to create: </h2><br />
                    <textarea name="prompt" id="text" value={payload?.prompt} onChange={(e) => { setPayload({ ...payload, prompt: e.target.value }) }}>
                    </textarea> <br />
                    <button type='submit'>Generate Article</button>
                </label>
            </form>
        </div >
    )
}

export default AddArticles
