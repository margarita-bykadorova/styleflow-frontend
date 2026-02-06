import StructureSection from "./StructureSection"

export default function StructurePanel({sections}){

    const sectionEl = (sections ?? []).map(section=>{
        return(
            <StructureSection key={section.id} section={section}/>
    )})

    return(
        <section className="structure-panel">
            <h3 className="panel-title">Page structure</h3>
            <div>
                {sectionEl.length === 0
                    ? <p>Add your first section</p>
                    : sectionEl
                }
                <div className="structure-actions">
                    <button>Add Section</button>
                </div>
            </div>
        </section>
    )
}