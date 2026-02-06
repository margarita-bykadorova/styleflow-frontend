import React from "react";
import { useParams } from "react-router-dom";
import { getPage } from "../../api";
import StructurePanel from "./StructurePanel";
import CanvasPanel from "./CanvasPanel";
import PropertiesPanel from "./PropertiesPanel";

export default function Editor(){
    const {id} = useParams();
    const [page, setPage] = React.useState(null);
    const sections = page?.data?.sections ?? []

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
                <h2>{page ? page.name : "Loading…"}</h2>
            </div>

            <div className="editor-screen">
                <StructurePanel sections={sections}/>
                <CanvasPanel sections={sections}/>
                <PropertiesPanel />
            </div>
        </div>
    )
}