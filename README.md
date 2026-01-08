# Deframe SDK XO Connect - Proof of Concept

Este projeto é um **proof of concept** do uso da widget da Deframe (`kek-testing-something-16abc`) para uma aplicação dentro da Corretora Beexo utilizando a **XO Connect**.

## ⚠️ Importante

Esta aplicação é encapsulada via **iframe** e **não deve funcionar fora desse fluxo**. Ela foi projetada especificamente para ser integrada dentro do ambiente da Corretora Beexo.

## 📋 Sobre o Projeto

Este projeto demonstra a integração da widget Deframe Earn com o sistema de carteiras da Beexo através do XO Connect. O objetivo é permitir que usuários da Beexo interajam com estratégias de yield farming (earn) utilizando uma Safe Wallet criada a partir de sua carteira EOA (Externally Owned Account) da Beexo.

## 🔄 Processo de Funcionamento

### 1. Conexão com XO Connect (Beexo)

- A aplicação se conecta à carteira EOA do usuário através do **XO Connect** fornecido pela Beexo
- O XO Connect Provider é inicializado com as configurações de RPC para Ethereum e Polygon

### 2. Criação da Safe Wallet

- A partir da carteira EOA informada via XO Connect, uma **Safe Wallet** é criada automaticamente
- A Safe Wallet é criada através de uma chamada à API da Deframe (`/safe-wallet`)
- A EOA da Beexo se torna o proprietário (owner) da Safe Wallet

### 3. Geração e Execução de Transações

- A widget Deframe (`EarnWidget`) gera transações (bytecodes) para interações com estratégias de earn
- Essas transações são configuradas para serem executadas na Safe Wallet (`bytecodeOutput: "safeWallet"`)
- As transações geradas pela widget devem ser **assinadas e executadas** a partir da aprovação da EOA da Beexo via Safe Wallet
- O processo de assinatura e execução é gerenciado através do handler `handleProcessBytecode` que:
  - Solicita a assinatura da transação via XO Connect
  - Executa a transação na blockchain
  - Atualiza o status da transação na widget

## 🛠️ Tecnologias Utilizadas

- **React** + **TypeScript** + **Vite**
- **kek-testing-something-16abc** (Widget Deframe)
- **xo-connect** (Integração com carteira Beexo)
- **ethers.js** (Interação com blockchain)
- **Tailwind CSS** (Estilização)

## 📦 Instalação

```bash
yarn install
```

## 🔧 Configuração

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
VITE_APP_DEFRAME_API_URL=https://api.deframe.com
VITE_APP_DEFRAME_API_KEY=sua_api_key_aqui
VITE_APP_ETHEREUM_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/seu_key
VITE_APP_POLYGON_RPC_URL=https://polygon-mainnet.g.alchemy.com/v2/seu_key
```

## 🚀 Executando o Projeto

```bash
# Desenvolvimento
yarn dev

# Build para produção
yarn build

# Preview do build
yarn preview
```

## 📝 TODO

- [ ] Integrar transfers de **in** (depósitos) da EOA para a Safe Wallet nas estratégias de earn
- [ ] Integrar transfers de **out** (saques) da Safe Wallet para a EOA nas estratégias de earn

## 🔐 Segurança

Este projeto foi desenvolvido para funcionar exclusivamente dentro de um iframe no ambiente da Corretora Beexo. Não utilize este código em ambientes não controlados sem as devidas verificações de segurança.

## 📄 Licença

Este é um projeto de proof of concept desenvolvido para uso interno da Corretora Beexo.
