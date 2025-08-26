import React, { useState, useEffect } from "react";

const AdivinheONumero = () => {
    const [numeroSecreto, setNumeroSecreto] = useState(null);
    const [palpite, setPalpite] = useState("");

    useEffect(() => {
        // Gera o número aleatório apenas uma vez
        setNumeroSecreto(Math.floor(Math.random() * 50) + 1);
    }, []);

    const verificarPalpite = () => {
        const palpiteNumero = parseInt(palpite, 10);

        if (isNaN(palpiteNumero)) {
            alert("Digite um número válido!");
            return;
        }

        if (numeroSecreto === null) return;

        if (palpiteNumero === numeroSecreto) {
            alert("Parabéns! Você acertou!");
        } else if (palpiteNumero > numeroSecreto) {
            alert("O palpite está muito alto.");
        } else {
            alert("O palpite está muito baixo.");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Adivinhe o Número (1-50)</h2>
            <input
                type="number"
                value={palpite}
                onChange={(e) => setPalpite(e.target.value)}
                placeholder="Digite seu palpite"
            />
            <button onClick={verificarPalpite}>Adivinhar!</button>
        </div>
    );
};

export default AdivinheONumero;
