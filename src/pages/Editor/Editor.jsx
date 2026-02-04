import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPage } from "../../api";
import PageStructure from "./PageStructure";
import Canva from "./Canva";
import PageProperties from "./PageProperties";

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
        <div className="editor-page">
            <div className="editor-topbar">
                <h2>{page.name}</h2>
            </div>

            <div className="editor-screen">
                <PageStructure />
                <Canva />
                <PageProperties />
            </div>
        </div>
    )
}