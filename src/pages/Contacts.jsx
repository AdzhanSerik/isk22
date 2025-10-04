import { useState } from "react"

export default function Contacts() {
    const [nameUser, setNameUser] = useState('Dilnaz')
    return (
        <div>
            <h1 onClick={() => { setNameUser('Rinat') }} className="text-3xl">nameUser: {nameUser}</h1>
            <h1>87074148201</h1>
        </div>
    )
}