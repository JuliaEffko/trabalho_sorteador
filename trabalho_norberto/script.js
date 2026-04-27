function sortear() {

    let texto = document.getElementById("entrada").value;
    let tipo = document.getElementById("tipo").value;
    let resultado;

    if (tipo == "nomes") {

        let nomes = texto.split(",");
        resultado = nomes[Math.floor(Math.random() * nomes.length)];

    } else {

        let n = texto.split("-");
        resultado = Math.floor(Math.random() * (n[1] - n[0] + 1)) + Number(n[0]);
    }

    document.getElementById("resultado").innerHTML = "Resultado: " + resultado;
}






// Math.random() gera um número entr 0 e 1
// site exemplo: https://pt.stackoverflow.com/
// texto.split divide os nomes usando vírgula
// Math.floor arredonda para baixo(vira numero inteiro)

// NAO CONSEGUIMOS FAZER ELE SORTEAR NUMEROS 