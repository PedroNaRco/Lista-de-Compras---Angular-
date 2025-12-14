# 🛒 Lista de Compras - Angular Life Cycle

Uma aplicação web moderna de lista de compras desenvolvida em Angular, demonstrando o uso de **Lifecycle Hooks** e gerenciamento de estado com **LocalStorage**.

![Angular](https://img.shields.io/badge/Angular-15.1.0-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.8.4-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![FontAwesome](https://img.shields.io/badge/FontAwesome-6.2.0-339AF0?style=for-the-badge&logo=fontawesome&logoColor=white)

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como uma aplicação prática para demonstrar o funcionamento dos **Lifecycle Hooks** do Angular, incluindo:

- `OnInit` - Inicialização de componentes
- `OnChanges` - Detecção de mudanças em inputs
- `DoCheck` - Detecção customizada de mudanças
- `OnDestroy` - Limpeza antes da destruição do componente

A aplicação permite criar, editar, deletar e gerenciar uma lista de compras, com persistência de dados usando LocalStorage.

## ✨ Funcionalidades

- ✅ **Adicionar itens** à lista de compras
- ✏️ **Editar itens** existentes
- 🗑️ **Deletar itens** da lista
- 🧹 **Limpar toda a lista** de uma vez
- 💾 **Persistência de dados** com LocalStorage
- 📅 **Data de criação** automática para cada item
- ✔️ **Marcar itens como comprados**
- 🎨 **Interface moderna e responsiva**

## 🚀 Tecnologias Utilizadas

- **Angular 15.1.0** - Framework principal
- **TypeScript 4.8.4** - Linguagem de programação
- **RxJS 7.5.0** - Programação reativa
- **FontAwesome 6.2.0** - Ícones
- **LocalStorage API** - Persistência de dados

## 📁 Estrutura do Projeto

```
src/app/
├── components/
│   ├── input/              # Componente de entrada de dados
│   │   ├── input.component.ts
│   │   ├── input.component.html
│   │   └── input.component.css
│   └── item/               # Componente de exibição de item
│       ├── item.component.ts
│       ├── item.component.html
│       └── item.component.css
├── interfaces/
│   └── iItem.ts            # Interface do modelo Item
├── service/
│   └── lista-de-compra.service.ts  # Serviço de gerenciamento da lista
├── app.component.ts        # Componente principal
├── app.component.html
├── app.component.css
└── app.module.ts           # Módulo principal
```

## 🏗️ Arquitetura

### Componentes

#### **AppComponent**
Componente raiz que gerencia o estado global da aplicação.
- Implementa `OnInit` e `DoCheck`
- Gerencia a lista de compras
- Coordena ações de edição e exclusão

#### **InputComponent**
Responsável pela entrada e edição de itens.
- Implementa `OnInit` e `OnChanges`
- Alterna entre modo "Adicionar" e "Editar"
- Valida e limpa campos após submissão

#### **ItemComponent**
Exibe cada item da lista individualmente.
- Implementa `OnInit`, `OnChanges` e `OnDestroy`
- Emite eventos para edição e exclusão
- Utiliza FontAwesome para ícones

### Serviços

#### **ListaDeCompraService**
Serviço singleton que gerencia a lógica de negócio.
- CRUD completo de itens
- Sincronização com LocalStorage
- Geração automática de IDs

### Interface

#### **Item**
```typescript
interface Item {
  id: number;
  nome: string;
  data: string;
  comprado: boolean;
}
```

## 🔄 Lifecycle Hooks Implementados

### OnInit
- **AppComponent**: Carrega a lista do LocalStorage
- **InputComponent**: Inicializa o componente
- **ItemComponent**: Log de inicialização

### OnChanges
- **InputComponent**: Detecta quando um item é passado para edição e altera o modo do formulário
- **ItemComponent**: Monitora mudanças nas propriedades do item

### DoCheck
- **AppComponent**: Atualiza o LocalStorage a cada ciclo de detecção de mudanças

### OnDestroy
- **ItemComponent**: Log quando o item é removido da lista

## 🛠️ Instalação e Execução

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Angular CLI

### Passos para instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd life-cycle-projeto-inicial
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o servidor de desenvolvimento**
```bash
npm start
# ou
ng serve
```

4. **Acesse a aplicação**
```
http://localhost:4200
```

## 📝 Como Usar

1. **Adicionar um item**
   - Digite o nome do item no campo de entrada
   - Clique em "Salvar Item"

2. **Editar um item**
   - Clique no ícone de lápis (✏️) ao lado do item
   - O campo de entrada será preenchido com o nome atual
   - Modifique o texto
   - Clique em "Editar Item"

3. **Deletar um item**
   - Clique no ícone de lixeira (🗑️) ao lado do item

4. **Limpar toda a lista**
   - Clique no botão "Limpar Lista" no cabeçalho

## 🐛 Correções Recentes

### Versão 1.0.1
- ✅ Corrigido bug onde o botão mostrava "Editar Item" ao invés de "Salvar Item" no carregamento inicial
- ✅ Corrigido erro `Cannot read properties of undefined (reading 'id')` no console
- ✅ Habilitada a persistência de dados ao editar itens (descomentado `atualizarLocaoStorage()`)

## 🧪 Testes

Para executar os testes unitários:

```bash
npm test
# ou
ng test
```

## 📦 Build de Produção

Para criar uma build de produção:

```bash
npm run build
# ou
ng build
```

Os arquivos compilados estarão na pasta `dist/`.

## 🎯 Conceitos Aprendidos

Este projeto demonstra:

- ✅ Comunicação entre componentes (Parent-Child)
- ✅ Event Emitters e Output decorators
- ✅ Input decorators e Property Binding
- ✅ Two-way data binding com ngModel
- ✅ Diretivas estruturais (*ngIf, *ngFor)
- ✅ Serviços e Dependency Injection
- ✅ Lifecycle Hooks do Angular
- ✅ LocalStorage API
- ✅ TypeScript Interfaces

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para aprendizado de Angular e Lifecycle Hooks.

---

⭐ Se este projeto foi útil para você, considere dar uma estrela!
