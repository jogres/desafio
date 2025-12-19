# Guia de Contribuição

## Desenvolvimento Local

1. Siga as instruções do README.md para setup inicial
2. Crie uma branch para sua feature: `git checkout -b feature/nova-funcionalidade`
3. Faça commits granulares e descritivos
4. Execute testes antes de commitar: `npm run test`
5. Verifique lint: `npm run lint` (quando disponível)

## Padrões de Código

- Use TypeScript strict mode
- Siga as convenções do ESLint/Prettier
- Escreva testes para novas funcionalidades
- Documente decisões arquiteturais importantes

## Commits

Prefira commits pequenos e focados:
- `feat: adiciona busca por telefone`
- `fix: corrige validação de email`
- `refactor: simplifica service de contatos`

