console.log("=== CRIANDO AS VARIÁVEIS ===");

var variavelVar = "Sou uma variável var";
let variavelLet = "Sou uma variável let";  
const variavelConst = "Sou uma variável const";

console.log("Valor inicial da var:", variavelVar);
console.log("Valor inicial da let:", variavelLet);
console.log("Valor inicial da const:", variavelConst);

console.log("\n=== TENTANDO REATRIBUIR VALORES ===");

variavelVar = "Novo valor para var";
variavelLet = "Novo valor para let";

console.log("Novo valor da var:", variavelVar);
console.log("Novo valor da let:", variavelLet);

try {
    variavelConst = "Tentando mudar const";
} catch (error) {
    console.log("ERRO ao tentar reatribuir const:", error.message);
}

console.log("Valor da const (não mudou):", variavelConst);

console.log("\n=== TESTANDO REDECLARAÇÃO COM VAR ===");

var variavelVar = "Redeclarei a variável var";
console.log("Variável var redeclarada:", variavelVar);

try {
    let variavelLet = "Tentando redeclarar let";
} catch (error) {
    console.log("ERRO ao tentar redeclarar let:", error.message);
}

try {
    const variavelConst = "Tentando redeclarar const";
} catch (error) {
    console.log("ERRO ao tentar redeclarar const:", error.message);
}

console.log("\n=== DEMONSTRANDO ESCOPO ===");

function testarEscopo() {
    if (true) {
        var varNoBloco = "var dentro do bloco";
        let letNoBloco = "let dentro do bloco";
        const constNoBloco = "const dentro do bloco";
    }
    
    console.log("var fora do bloco:", varNoBloco);
    
    try {
        console.log("let fora do bloco:", letNoBloco);
    } catch (error) {
        console.log("ERRO - let não acessível fora do bloco:", error.message);
    }
    
    try {
        console.log("const fora do bloco:", constNoBloco);
    } catch (error) {
        console.log("ERRO - const não acessível fora do bloco:", error.message);
    }
}

testarEscopo();

console.log("\n=== RESUMO ===");
console.log("✓ var: pode ser reatribuída e redeclarada, tem escopo de função");
console.log("✓ let: pode ser reatribuída, NÃO pode ser redeclarada, tem escopo de bloco");
console.log("✓ const: NÃO pode ser reatribuída nem redeclarada, tem escopo de bloco");