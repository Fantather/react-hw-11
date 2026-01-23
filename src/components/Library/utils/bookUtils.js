export function getCoverUrl(id) {
    return `https://covers.openlibrary.org/b/id/${id}-M.jpg`;
}

export function getSearchUrl(request)
{
    return `https://openlibrary.org/search.json?q=${request.replaceAll(" ", "+")}`;
}

export function normalizeBookData(book) {
    const placeholder = "_";
    const defaultImage = "https://placehold.co/180x295?text=No+Cover";

    const {
        key,
        title, 
        author_name, 
        first_publish_year, 
        cover_i, 
        number_of_pages_median, 
        language, 
        isbn,
        annotation
    } = book;

    const normalizedBook = {
        key: key || crypto.randomUUID(),
        title: title || "Без названия",
        authors_name: author_name ? author_name.join(", ") : "Не известно",
        first_publish_year: first_publish_year || placeholder,
        cover: cover_i ? getCoverUrl(cover_i) : defaultImage,
        number_of_pages_median: number_of_pages_median || placeholder,
        languages: language ? language.join(", ") : placeholder,
        isbn: (isbn && isbn[0]) || placeholder,
        annotation: annotation || "Место для аннотации"
    };

    return normalizedBook;
}