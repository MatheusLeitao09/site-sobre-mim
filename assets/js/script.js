// 1. Seleciona o botão e o corpo (body) do documento
const botao = document.getElementById("alternar-tema");
const body = document.body;

// 2. Adiciona um "ouvinte" de evento (EventListener) para o clique no botão
botao.addEventListener("click", () => {
    // 3. Verifica se o tema atual é CLARO (usando a classe CSS 'claro')
    if (body.classList.contains("claro")) {
        
        // Se for CLARO, troca para ESCURO
        
        // Remove a classe 'claro' e adiciona a classe 'escuro'
        body.classList.replace("claro", "escuro");
        
        // Atualiza o texto do botão
        botao.textContent = "Ativar Modo Claro 🌞";

    } else {
        
        // Se for ESCURO (ou não for claro), troca para CLARO
        
        // Remove a classe 'escuro' e adiciona a classe 'claro'
        body.classList.replace("escuro", "claro");
        
        // Atualiza o texto do botão
        botao.textContent = "Ativar Modo Escuro 🌙";
    }
});