const urlUSD = "https://economia.awesomeapi.com.br/json/last/USD-BRL";
const urlEUR = "https://economia.awesomeapi.com.br/json/last/EUR-BRL";
const urlBTC = "https://economia.awesomeapi.com.br/json/last/BTC-BRL";
const urlETH = "https://economia.awesomeapi.com.br/json/last/ETH-BRL";

let btnConvert = document.querySelector("#btn-convert");
let convertTo = document.querySelector("#converts-to");
let convertFrom = document.querySelector("#converts-from");
let valueToConvert = document.querySelector("#value-to");

let valueFromConvert = document.querySelector("#value-from-convert");

let srcImgCountry = document.querySelector("#src-img-coutry");
let nameCountry = document.querySelector("#name-country");
let valueToResult = document.querySelector("#value-to-convert");

btnConvert.addEventListener("click", function() { 
    
    if(convertTo.value === "BRL" && convertFrom.value === "USD") {
        pegarDolar().then(valorDolar => {
            const valorConvertido = valueToConvert.value / valorDolar;
            srcImgCountry.src = "./assets/img/icon-flag-USA.svg";
            srcImgCountry.alt = "Bandeira dos Estados Unidos";
            srcImgCountry.title = "Dólar Americano";
            nameCountry.textContent = "Dólar Americano";
            valueToResult.textContent = formatarDolar(valorConvertido);
        });

    } else if(convertTo.value === "BRL" && convertFrom.value === "EUR") {
        pegarEuro().then(valorEuro => {
            const valorConvertido = valueToConvert.value / valorEuro;
            srcImgCountry.src = "./assets/img/icon-flag-EUR.svg";
            srcImgCountry.alt = "Bandeira da União Europeia";
            srcImgCountry.title = "Euro";
            nameCountry.textContent = "Euro";
            valueToResult.textContent = formatarEuro(valorConvertido);
        });

    } else if(convertTo.value === "BRL" && convertFrom.value === "BTC") {
        pegarBitcoin().then(valorBitcoin => {
            const valorConvertido = valueToConvert.value / valorBitcoin;
            srcImgCountry.src = "https://imgs.search.brave.com/QlbJL9MSDfanEuM2QM7pAng9wJb51u7HghyYiBcONvc/rs:fit:40:40:1:0/g:ce/aHR0cHM6Ly9jb2lu/LWltYWdlcy5jb2lu/Z2Vja28uY29tL2Nv/aW5zL2ltYWdlcy8x/L2xhcmdlL2JpdGNv/aW4ucG5nPzE2OTY1/MDE0MDA";
            srcImgCountry.alt = "Bandeira do BitCoin";
            srcImgCountry.title = "BitCoin";
            nameCountry.textContent = "BitCoin";
            valueToResult.textContent = formatarBitcoin(valorConvertido);
        });

    } else if(convertTo.value === "BRL" && convertFrom.value === "ETH") {
        pegarEthereum().then(valorEthereum => {
            const valorConvertido = valueToConvert.value / valorEthereum;
            srcImgCountry.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Ethereum_logo_2014.svg/960px-Ethereum_logo_2014.svg.png";
            srcImgCountry.alt = "Logo do Ethereum";
            srcImgCountry.title = "Ethereum";
            srcImgCountry.style.width = "36px";
            srcImgCountry.style.height = "50px";

            nameCountry.textContent = "Ethereum";
            valueToResult.textContent = formatarEthereum(valorConvertido);
        });

    } else {
        alert("Conversão não suportada.");
    }

    valueFromConvert.textContent = formatarReais(valueToConvert.value);

});

convertFrom.addEventListener("change", function() {
    if(convertFrom.value === "USD") {
        pegarDolar().then(valorDolar => {
            const valorConvertido = valueToConvert.value / valorDolar;
            srcImgCountry.src = "./assets/img/icon-flag-USA.svg";
            srcImgCountry.alt = "Bandeira dos Estados Unidos";
            srcImgCountry.title = "Dólar Americano";
            nameCountry.textContent = "Dólar Americano";
            valueToResult.textContent = formatarDolar(valorConvertido);
        });
    } else if(convertFrom.value === "EUR") {
        pegarEuro().then(valorEuro => {
            const valorConvertido = valueToConvert.value / valorEuro;
            srcImgCountry.src = "./assets/img/icon-flag-EUR.svg";
            srcImgCountry.alt = "Bandeira da União Europeia";
            srcImgCountry.title = "Euro";
            nameCountry.textContent = "Euro";
            valueToResult.textContent = formatarEuro(valorConvertido);
        });
    } else if(convertFrom.value === "BTC") {
        pegarBitcoin().then(valorBitcoin => {
            const valorConvertido = valueToConvert.value / valorBitcoin;
            srcImgCountry.src = "https://imgs.search.brave.com/QlbJL9MSDfanEuM2QM7pAng9wJb51u7HghyYiBcONvc/rs:fit:40:40:1:0/g:ce/aHR0cHM6Ly9jb2lu/LWltYWdlcy5jb2lu/Z2Vja28uY29tL2Nv/aW5zL2ltYWdlcy8x/L2xhcmdlL2JpdGNv/aW4ucG5nPzE2OTY1/MDE0MDA";
            srcImgCountry.alt = "Bandeira do BitCoin";
            srcImgCountry.title = "BitCoin";
            nameCountry.textContent = "BitCoin";
            valueToResult.textContent = formatarBitcoin(valorConvertido);
        });
    } else if(convertFrom.value === "ETH") {
        pegarEthereum().then(valorEthereum => {
            const valorConvertido = valueToConvert.value / valorEthereum;
            srcImgCountry.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Ethereum_logo_2014.svg/960px-Ethereum_logo_2014.svg.png";
            srcImgCountry.alt = "Logo do Ethereum";
            srcImgCountry.title = "Ethereum";
            srcImgCountry.style.width = "36px";
            srcImgCountry.style.height = "50px";
            nameCountry.textContent = "Ethereum";
            valueToResult.textContent = formatarEthereum(valorConvertido);
        });
    } else {
        alert("Conversão não suportada.");
    }
        valueFromConvert.textContent = formatarReais(valueToConvert.value);
});

const formatarReais = valor => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor);
};

const formatarDolar = valor => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(valor);
};

const formatarEuro = valor => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(valor);
};

const formatarBitcoin = valor => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'BTC'
    }).format(valor);
};

const formatarEthereum = valor => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'ETH'
    }).format(valor);
};


const pegarDolar = async () => {
  try {

    const response = await fetch(urlUSD);
    const data = await response.json();
    
    const valorDolar = data.USDBRL.bid;
    const valorDolarFloat = parseFloat(valorDolar);

    return valorDolarFloat;
  } catch (error) {
    console.error('Erro ao buscar cotação:', error);
  }
};

const pegarEuro = async () => {
  try {
    const response = await fetch(urlEUR);
    const data = await response.json();

    const valorEuro = data.EURBRL.bid;
    const valorEuroFloat = parseFloat(valorEuro);
    return valorEuroFloat;
  } catch (error) {
    console.error('Erro ao buscar cotação:', error);
  }
};

const pegarBitcoin = async () => {
    try {
        const response = await fetch(urlBTC);
        const data = await response.json();

        const valorBitcoin = data.BTCBRL.bid;
        const valorBitcoinFloat = parseFloat(valorBitcoin);
        return valorBitcoinFloat;
    } catch (error) {
        console.error('Erro ao buscar cotação:', error);
    }
};

const pegarEthereum = async () => {
    try {
        const response = await fetch(urlETH);
        const data = await response.json();

        const valorEthereum = data.ETHBRL.bid;
        const valorEthereumFloat = parseFloat(valorEthereum);
        return valorEthereumFloat;
    } catch (error) {
        console.error('Erro ao buscar cotação:', error);
    }
};