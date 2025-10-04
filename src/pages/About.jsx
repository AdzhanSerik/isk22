import { useState } from "react"

export default function About() {
    const [number, setNumber] = useState(0)
    return (
        <div className="flex items-center justify-center gap-20">
            <button onClick={() => { setNumber(number - 1) }} className="text-3xl bg-gray-400 w-20 h-20 flex items-center justify-center rounded-3xl">-</button>
            <p className="text-3xl">{number}</p>
            <button onClick={() => { setNumber(number + 1) }} className="text-3xl bg-gray-400 w-20 h-20 flex items-center justify-center rounded-3xl">+</button>
        </div>
    )
}