let numCompra = Number(prompt("digite o valor da compra"));
let numDesconto = numCompra - (numCompra * 0.02);
let cashback = numCompra * 0.02;

if(isNaN(numCompra)) {
    alert (`você não é um número`);
} else {

    if (numCompra >= 150) {
       alert (`o desconto será de ${numDescontpo}`);

    } else {
        alert (`o cashback será de ${cashback}`);
    }

}

