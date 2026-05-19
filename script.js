const urlUSD = "https://economia.awesomeapi.com.br/json/last/USD-BRL";
const urlEUR = "https://economia.awesomeapi.com.br/json/last/EUR-BRL";
const urlBTC = "https://economia.awesomeapi.com.br/json/last/BTC-BRL";
const urlETH = "https://economia.awesomeapi.com.br/json/last/ETH-BRL";

let btnConvert = document.querySelector("#btn-convert");
let convertTo = document.querySelector("#converts-to");
let convertFrom = document.querySelector("#converts-from");
let valueToConvert = document.querySelector("#value-to");

let srcImgCountry = document.querySelector("#src-img-coutry");
let nameCountry = document.querySelector("#name-country");
let valueToResult = document.querySelector("#value-to-convert");

btnConvert.addEventListener("click", function() { 
    
    if(convertTo.value === "BRL" && convertFrom.value === "USD") {
        pegarDolar().then(valorDolar => {
            const valorConvertido = valueToConvert.value / valorDolar;
            alert(`O valor convertido é: ${formatarDolar(valorConvertido)}`);
        });

    } else if(convertTo.value === "BRL" && convertFrom.value === "EUR") {
        pegarEuro().then(valorEuro => {
            const valorConvertido = valueToConvert.value / valorEuro;
            alert(`O valor convertido é: ${formatarEuro(valorConvertido)}`);
        });

    } else if(convertTo.value === "BRL" && convertFrom.value === "BTC") {
        pegarBitcoin().then(valorBitcoin => {
            const valorConvertido = valueToConvert.value / valorBitcoin;
            alert(`O valor convertido é: ${formatarBitcoin(valorConvertido)}`);
        });

    } else if(convertTo.value === "BRL" && convertFrom.value === "ETH") {
        pegarEthereum().then(valorEthereum => {
            const valorConvertido = valueToConvert.value / valorEthereum;
            alert(`O valor convertido é: ${formatarEthereum(valorConvertido)}`);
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
    console.log(valorDolar);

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
    console.log(valorEuro);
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
        console.log(valorBitcoin);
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
        console.log(valorEthereum);
        return valorEthereumFloat;
    } catch (error) {
        console.error('Erro ao buscar cotação:', error);
    }
};