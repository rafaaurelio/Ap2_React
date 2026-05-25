import { useState } from "react"
import Forms from "./Forms"

function ButtonLocation({ name }){
    const [location, setLocation] = useState(null)
    const [enable, setEnable] = useState(false)

    async function handleClickLocation(){

        if (!enable){
            const response = await fetch(
                "https://viacep.com.br/ws/94692-216/json/" // para testar na hora: 94692-216
            )

            const data = await response.json()
            setLocation(data)
        }

        setEnable(!enable)
    }

    return (
        <div className="header-padding">
            <h1>Seja bem vindo, {name ? ` ${name}` : " visitante"}</h1>
            <button onClick={handleClickLocation} className="location-btn">Localização</button>

            {enable && location &&(
                <div className="location-grid"> 
                    <h2>CEP: {location.cep}</h2>
                    <h2>CIDADE: {location.localidade}</h2>
                    <h2>BAIRRO: {location.bairro}</h2>
                    <h2>AV/RUA: {location.logradouro}</h2>
                </div>
            )}

        </div>
    )
}

export default ButtonLocation;

