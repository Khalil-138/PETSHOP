import { useState } from "react"
import { createDog } from "../../api/dogs";
import { useNavigate } from "react-router-dom";
import './styles.css'

const INITIAL_STATE = {
    nome: '',
    email: '',
    senha: '',
    ativo: true
}

export default function CreateDog() {
    const navigate = useNavigate()
    const [dog, setDog] = useState(INITIAL_STATE)

    const handleChange = (e) => {
        const { id, value } = e.target;
        setDog({
            ...dog,
            [id]: value
        })
    }

    const handleReset = (e) => {
        e.preventDefault()
        setDog(INITIAL_STATE)
    }

    const handleSave = async (e) => {
        e.preventDefault()
        // seria idela validar os valores do objeto antes de enviar
        const response = await createDog(dog)

        if (response.status === 201) {
            navigate('/dogs')
        } else {
            console.log(response)
        }
    }

    return (
        <div className="form">
            <form>
                <div>
                    <label>Nome: </label>
                    <input type="text" name="nome" id='nome' value={dog.nome} onChange={handleChange} />
                </div>
                <div>
                    <label>Email: </label>
                    <input type="email" name="email" id='email' value={dog.email} onChange={handleChange} />
                </div>
                <div>
                    <label>Senha: </label>
                    <input type="password" name="senha" id='senha' value={dog.senha} onChange={handleChange} />
                </div>
                <div className="actions">
                    <button
                        type="reset"
                        onClick={handleReset}
                    >Limpar</button>
                    <button
                        type="submit"
                        onClick={handleSave}
                    >Enviar</button>
                </div>
            </form>
        </div>
    )
}