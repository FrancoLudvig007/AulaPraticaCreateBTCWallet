//importando as dependências necessárias
const bip32 = require('bip32')
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

//definindo a rede Bitcoin (testnet)
//Rede principal seria bitcoin.networks.bitcoin
//Rede de teste seria a testnet
const network = bitcoin.networks.testnet

//Derivação de carteiras HD
const path = "m/49'/1'/0'/0/0"


//criando uma frase mnemônica aleatória
let mnemonic = bip39.generateMnemonic() //gerando uma frase mnemônica aleatória
const seed = bip39.mnemonicToSeedSync(mnemonic) //convertendo a frase mnemônica em uma semente

//Criando a raiz da carteira HD a partir da semente
let root = bip32.fromSeed(seed, network) //criando a raiz da carteira HD a partir da semente

//criando uma conta - par chave pública/privada
let account = root.derivePath(path) //derivando a conta usando o caminho definido
let node = account.derive(0).derive(0) //derivando o nó para o primeiro endereço

//gerando o endereço Bitcoin (testnet) a partir da chave pública
let btcAddress = bitcoin.payments.p2pkh({
    pubkey: node.publicKey,
    network: network,
}).address

console.log("Carteira Bitcoin (Testnet) criada com sucesso!")
console.log("Frase mnemônica:", mnemonic)
console.log("Endereço Bitcoin (Testnet):", btcAddress)
console.log("Chave privada (WIF):", account.toWIF())