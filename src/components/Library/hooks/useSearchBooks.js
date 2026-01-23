// Создайте веб-приложение для поиска книг по названию или автору с использованием Open Library API. 
// Ссылка на API: https://openlibrary.org/search.json?q=harry+potter

// Пользователь вводит запрос (название книги или автора). 
// Приложение отправляет его через библиотеку Axios.

import axios from "axios";
import { useEffect, useState } from "react";
import { getSearchUrl, normalizeBookData } from "../utils/bookUtils";


export default function useSearchBooks(initRequest = "")
{
    const [books, setBooks] = useState([]);
    const [request, setRequest] = useState(initRequest);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function getBooks(request) {
            try{
                setIsLoading(true);
                
                const result = await axios.get(getSearchUrl(request));
                const books = result.data.docs
                const normalizedBooks = books.map(book => normalizeBookData(book));
                setBooks(normalizedBooks);
                setIsLoading(false);
            } catch(error) {
                console.error("Ошибка при загрузке:", error);
            }
        }

        getBooks(request)
    }, [request]);

    return {books, isLoading, setRequest};
}

