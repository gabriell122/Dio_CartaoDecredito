# Identificador de Bandeira de Cartão

Simples utilitário em Node.js para identificar a bandeira (Visa, MasterCard, Amex, etc.) a partir do número do cartão e realizar validação Luhn.

Uso rápido:

```
node index.js 4111111111111111
```

API:

- `detectCardBrand(number)` — retorna um objeto `{ brand, valid }`.
- `luhnCheck(number)` — retorna `true` ou `false`.

Observações:

- A detecção usa prefixes/IINs comuns, não é garantia absoluta.
- Não armazene números reais de cartões em ambiente inseguro.
