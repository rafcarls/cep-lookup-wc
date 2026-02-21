# CepLookup Web Component

Componente Web reutilizável para **consulta de CEP**, desenvolvido com foco em **didática, organização e boas práticas**.

Este projeto serve tanto como **componente funcional** quanto como **material de estudo** para criação de futuros Web Components.

## O que é o CepLookup

O `CepLookup` é um **Custom Element** (`<cep-lookup>`) que permite:

- Digitar um CEP com **máscara automática**
- Validar o CEP informado
- Consultar a API pública **ViaCEP**
- Exibir endereço retornado ou mensagens de erro

## Tecnologias utilizadas

- **Web Components**
    - Custom Elements
    - Shadow DOM

- **JavaScript moderno (ES2022+)**
    - Classes
    - Métodos privados (`#method`)

- **Fetch API**
- **HTML + CSS nativos**
- [**API ViaCEP**](https://viacep.com.br/)

> Sem frameworks ou dependências externas.

## Como usar

### Importar o componente

> Recomenda-se importar no `<head>` para pré-carregamento do módulo e registro antecipado.

```html
<script type="module" src="/components/cep-lookup/cep-lookup.js"></script>
```

### Componente básico

```html
<cep-lookup></cep-lookup>
```

O componente é renderizado automaticamente.

### Com valor inicial

```html
<cep-lookup value="11704900"></cep-lookup>
```

Ao receber um CEP válido, a consulta é feita automaticamente.

## API

### Eventos

| Evento             | Descrição                          |
| :----------------- | :--------------------------------- |
| cep-lookup:success | Disparado ao consultar com sucesso |
| cep-lookup:error   | Disparado em caso de erro          |

### Propriedades

| Propriedade | Descrição                    |
| :---------- | :--------------------------- |
| value       | Retorna os dados do endereço |

> **Demonstração prática:** veja o diretório [`/demo`](./demo) para um exemplo completo de uso da API.

## Escalabilidade

O diretório `templates` armazena o arquivo `default.js`, que define a **UI padrão do componente** e serve como **base para criação de novos layouts ou variações visuais**.

Essa abordagem permite:

- Reutilização da lógica com diferentes interfaces
- Criação de temas
- Customização visual sem alterar o core do componente

Também é possível integrar com frameworks de CSS como **Tailwind** ou **Bootstrap**, mantendo a separação entre comportamento e apresentação.

## Licença

Este projeto está licenciado sob os termos da [Licença MIT](https://opensource.org/licenses/MIT).

## Autor

Rafael Carls
