function verificarPalindromo(string) {
    // Normaliza: minúsculas, remove espaços e pontuação simples
    let limpa = string
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // tira acentos
        .replace(/[^a-z0-9]/g, ""); // só mantém letras e números

    let invertida = "";

    for (let i = limpa.length - 1; i >= 0; i--) {
        invertida += limpa[i];
    }

    return limpa === invertida;
}

// Testes da Etapa 3
console.log("ana ->", verificarPalindromo("ana"));
console.log("radar ->", verificarPalindromo("radar"));
console.log("casa ->", verificarPalindromo("casa"));
console.log("121 ->", verificarPalindromo("121"));
console.log("A mala nada na lama ->", verificarPalindromo("A mala nada na lama"));
console.log("Socorram-me subi no ônibus em Marrocos ->", verificarPalindromo("Socorram-me subi no ônibus em Marrocos"));


