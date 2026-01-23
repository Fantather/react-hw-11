import { Container, Spinner } from "react-bootstrap";

import { useState } from "react";
import useSearchBooks from "../hooks/useSearchBooks";

import BookSearch from "./BookSearch";
import BooksList from "./BooksList/BooksList";


export default function SearchPage()
{
    const [userRequest, setUserRequest] = useState("");
    const {books, isLoading, setRequest} = useSearchBooks(userRequest);
    return(
        <Container className="mt-4" style={{backgroundColor: '#f8f9fa'}}>
            <BookSearch 
                value={userRequest} 
                onValueChange={e => setUserRequest(e.target.value)} 
                onSearchClick={() => setRequest(userRequest)} 
            />
            {isLoading ? (
                    <div className="d-flex justify-content-center my-5">
                        <Spinner animation="border" variant="primary" />
                    </div>
                ) 
                : (<BooksList books={books}/>)
            }
        </Container>
    )
}