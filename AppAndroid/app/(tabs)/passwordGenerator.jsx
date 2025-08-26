import React, { useState, useEffect } from "react";

const GeradorDeSenha = () => {
    const [senha, setSenha] = useState("");

    const gerarSenha = () => {
        const caracteres = "abcdefghijklmnopqrstuvwxyz0123456789";
        let novaSenha = "";
        for (let i = 0; i < 8; i++) {
            const indice = Math.floor(Math.random() * caracteres.length);
            novaSenha += caracteres[indice];
        }
        setSenha(novaSenha);
    };

    // Gera uma senha inicial ao montar o componente
    useEffect(() => {
        gerarSenha();
    }, []);

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h2>Senha Gerada:</h2>
            <p style={{ fontSize: "24px", fontWeight: "bold", color: "#007BFF" }}>
                {senha}
            </p>
            <button onClick={gerarSenha} style={{ padding: "10px 20px", fontSize: "16px" }}>
                Gerar Nova Senha
            </button>
        </div>
    );
};

export default GeradorDeSenha;