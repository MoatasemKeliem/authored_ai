import { useState } from 'react'
import type { Articles, Author, CreateArticle } from '../model/ArticlesModel'
import axios from 'axios'
import { URL } from "../utils/URL"
import { useAuth } from '../context/AuthContext'


const useArticle = () => {
    const [articles, setArticles] = useState<Articles[] | []>([])
    const [article, setArticle] = useState<Articles | null>(null)
    const [createArticle, setCreateArticle] = useState<CreateArticle | null>(null)
    const [authorArticle, setAuthorArticle] = useState<Articles[] | null>(null)
    const [authors, setAuthors] = useState<Author[] | null>(null)
    const token = localStorage.getItem("token")
    const { setUser, user } = useAuth()


    const getArticles = async () => {
        try {
            const response = await axios.get(`${URL}/articles`,
                { headers: { Authorization: `Bearer ${token}` } }
            )
            setArticles(response.data)
            console.log(response.data)
        } catch (error) {
            console.error("coludn't get articles", error)
            throw new Error()
        }
    }

    const getArticleById = async (id: number) => {
        try {
            const response = await axios.get(`${URL}/articles/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            setArticle(response.data)
        } catch (error) {
            console.error(`coludn't get article with the id of ${id}`, error)
            throw new Error()
        }

    }

    const addArticle = async (payload: CreateArticle) => {
        try {
            const response = await axios.post(`${URL}/articles/generate`, payload, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setCreateArticle(response.data)
        } catch (error) {
            console.error(`coludn't create article!`, error)
            throw new Error()
        }
    }

    const deleteArticle = async (id: number) => {
        try {
            await axios.delete(`${URL}/articles/delete/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            if (user) {
                const updatedUser = {
                    ...user, articles: user.articles.filter(a => a?.id !== id)
                }
                localStorage.setItem("user", JSON.stringify(updatedUser))
                setUser(updatedUser)
            }
        } catch (error) {
            console.error("coludn't delete article", error)
            throw new Error()
        }

    }

    const getArticlesByAuthor = async (id: number) => {
        try {
            const response = await axios.get(`${URL}/articles/author/${id}`,
                { headers: { Authorization: `Bearer ${token}` } }
            )
            setAuthorArticle(response.data)
        } catch (error) {
            console.error("Couldn't find Authors articles", error)
            throw new Error();
        }
    }

    const getAllAuthors = async () => {
        try {
            const response = await axios.get(`${URL}/articles/all-authors`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setAuthors(response.data)
            console.log(response.data)
        } catch (error) {
            console.error("Couldn't Find Authors", error)
            throw new Error();
        }
    }

    return { articles, getArticles, getArticleById, article, authorArticle, getArticlesByAuthor, authors, getAllAuthors, createArticle, addArticle, deleteArticle }
}

export default useArticle
