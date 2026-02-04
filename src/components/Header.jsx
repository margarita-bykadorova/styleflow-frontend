import { Link } from "react-router-dom"

export default function Header(){
    return(
        <header className="app-header">
            <nav className="app-nav">
                <span className="logo">CSS Visual Page Designer</span>
                <Link to="/">My Pages</Link>
            </nav>
        </header>
    )
}