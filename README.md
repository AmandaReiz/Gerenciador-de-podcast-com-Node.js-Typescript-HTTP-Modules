# API-HTTP de Podcasts

Uma API simples construída com Node.js e TypeScript, utilizando o módulo nativo `http` para servir uma lista de episódios de podcast.

Este projeto foi criado como um exemplo de uma API RESTful sem o uso de frameworks como Express ou Fastify, focando nos fundamentos do Node.js.

## Funcionalidades

*   Servidor HTTP básico.
*   Endpoint para listar episódios de um podcast específico.
*   Estrutura de projeto com separação de responsabilidades (servidor, controller, repositório).

## Como Começar

Siga as instruções abaixo para ter uma cópia do projeto rodando localmente.

### Pré-requisitos

Você vai precisar ter o Node.js (versão 18 ou superior) e um gerenciador de pacotes como npm ou yarn instalados.

### Instalação

1.  Clone o repositório:
    ```bash
    git clone https://github.com/AmandaReiz/Gerenciador-de-podcast-com-Node.js-Typescript-HTTP-Modules.git
    ```
2.  Navegue até a pasta do projeto:
    ```bash
    cd api-http
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```

### Executando o Servidor

Para iniciar o servidor, você pode usar o seguinte comando. É recomendado usar o `tsx` para desenvolvimento com TypeScript para ter recarregamento automático.

1.  Instale o `tsx` como uma dependência de desenvolvimento:
    ```bash
    npm install -D tsx
    ```
2.  Adicione o script `dev` ao seu `package.json`:
    ```json
    "scripts": {
      "dev": "tsx watch src/server.ts"
    }
    ```
3.  Inicie o servidor:
    ```bash
    npm run dev
    ```
O servidor estará disponível em `http://localhost:3333`.

## API

A API possui o seguinte endpoint:

### Listar Episódios

Retorna uma lista de episódios para um podcast específico.

*   **URL:** `/api/list`
*   **Método:** `GET`
*   **Query Params:**
    *   `p=<nome-do-podcast>` (obrigatório): O nome do podcast para buscar os episódios.

#### Exemplo de Uso

Usando `curl`:
```bash
curl "http://localhost:3333/api/list?p=hipsters"
```

#### Exemplo de Resposta (200 OK)

```json
[
  {
    "title": "Episódio 1",
    "members": "Membro A, Membro B",
    "published_at": "2023-01-01",
    "thumbnail": "http://example.com/thumb1.png",
    "description": "Descrição do episódio 1...",
    "file": {
      "url": "http://example.com/ep1.mp3",
      "type": "audio/mpeg",
      "duration": 3600
    }
  }
]
```

## Tecnologias Utilizadas

*   Node.js
*   TypeScript