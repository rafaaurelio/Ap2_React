import { useState } from "react"
import Card from "./Cards"
function Forms( {setUserName } ) {
    const [name, setName] = useState("")
    const [number, setNumber] = useState("")
    const [tipoPessoa, setTipoPessoa] = useState("")
    const [pagamento, setPagamento] = useState("")
    const [foto, setFoto] = useState("")
    const [users, setUsers] = useState([])

    function handleSubmit(event) {
        event.preventDefault()

        setUserName(name)

        if (
            !name ||
            !number ||
            !foto ||
            !tipoPessoa ||
            !pagamento
        ) {
            alert("Preencha todos os campos!")
            return
        }

        const novoUsuário = {
            name,
            number,
            tipoPessoa,
            pagamento,
            foto
        }

        const listaAtualizada = [
            ...users,
            novoUsuário
        ]

        listaAtualizada.sort((a, b) =>
            a.name.localeCompare(b.name))

        setUsers(listaAtualizada)


        setName("")
        setNumber("")
        setTipoPessoa("")
        setPagamento("")
        setFoto("")
    }

    return (
        <div className="forms-page">
            <Card users={users} />
            
            <form onSubmit={handleSubmit}
                className="form-container">
                <p>Nome</p>
                <input
                    type="text"
                    placeholder="Digite seu nome"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />
                <p>Telefone</p>
                <input
                    type="tel"
                    placeholder="Digite o telefone"
                    value={number}
                    onChange={(event) => setNumber(event.target.value.replace(/\D/g, ""))}
                    required
                />
                <p>Egresso/Convidado</p>
                <div className="radio-group">
                    <input
                        type="radio"
                        name="tipoPessoa"
                        value="Egresso/Convidado"
                        checked={tipoPessoa === "Egresso/Convidado"}
                        onChange={(event) => setTipoPessoa(event.target.value)}

                    />
                    <label> Sim</label>

                    <input
                        type="radio"
                        name="tipoPessoa"
                        value="Estudante"
                        checked={tipoPessoa === "Estudante"}
                        onChange={(event => setTipoPessoa(event.target.value))}

                    />
                    <label> Não</label>
                </div>
                <p>Pago</p>
                <div className="radio-group">
                    <input
                        type="radio"
                        name="pagamento"
                        value="Confirmado"
                        checked={pagamento === "Confirmado"}
                        onChange={(event => setPagamento(event.target.value))}

                    />
                    <label> Sim</label>

                    <input
                        type="radio"
                        name="pagamento"
                        value="Não Confirmado"
                        checked={pagamento === "Não Confirmado"}
                        onChange={(event => setPagamento(event.target.value))}

                    />
                    <label> Não</label>
                </div>
                <p>Foto</p>
                <input
                    type="url"
                    placeholder="URL da foto"
                    value={foto}
                    onChange={(event => setFoto(event.target.value))}
                    required
                />

                <button type="submit"
                className="btn-cadastrar">
                    Cadastrar
                </button>

                

            </form>

        </div>
    )
}
export default Forms;

