import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPage } from "../../api";

export default function Editor(){
    const {id} = useParams();
    const [page, setPage] = React.useState(null);
    const navigate = useNavigate();

    async function loadPage(id) {
        const data = await getPage(id);
        if (!data) {
            return;
        }
        setPage(data);
    }

    React.useEffect(()=> {
        loadPage(id);
    }, [id])

    if (!page) {
        return <p>Loading page…</p>
    }

    return(
        <>
            <h1>{page.name}</h1>
            <button onClick={() => navigate("/")}>← Back My Pages</button>
        </>
    )
}