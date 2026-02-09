import CanvasSection from "./CanvasSection"

export default function CanvasPanel({sections}){

    const sectionEl = (sections ?? []).map(section=>{
        return(
            <CanvasSection key={section.id} section={section}/>
        )
    })

    return(
        <section className="canvas">
            <h3 className="panel-title">Page view</h3>
            <div>
                {sectionEl}
            </div>
        </section>
    )
}