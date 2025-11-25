import { Link } from 'react-router-dom'
import './style.css'

export default function Header() {
    return (
        <header>
            <h1>PETSHOP</h1>
            <nav>
                <Link to='/'>
                    <button>
                        Inicio
                    </button>
                </Link>
                <Link to='/users'>
                    <button>
                        API
                    </button>
                </Link>
                <Link to='/dogs'>
                    <button>
                        API
                    </button>
                </Link>
            </nav>
        </header>
    )
}