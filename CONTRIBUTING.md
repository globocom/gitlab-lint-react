# Contribuindo para o gitlab-lint Frontend

Obrigado por querer contribuir com este projeto! Este guia curto descreve como preparar um contribution de forma clara e rápida.

## Antes de começar

- Procure por issues abertas que possam estar relacionadas à sua ideia para evitar duplicação.
- Para mudanças maiores, abra uma issue descrevendo o problema e a solução proposta antes de implementar.

## Fluxo sugerido

1. Faça fork do repositório para sua conta GitHub.
2. Clone seu fork:

```powershell
git clone https://github.com/<seu-usuario>/gitlab-lint-react.git
cd gitlab-lint-react
```

3. Crie uma branch com nome descritivo:

```powershell
git checkout -b feature/minha-melhora
```

4. Faça mudanças pequenas e commits frequentes. Use mensagens de commit claras.
5. Execute os testes e garanta que o código esteja formatado antes de abrir o PR.
6. Suba sua branch e abra um Pull Request contra a `master` (ou outra branch indicada pelos mantenedores):

```powershell
git push origin feature/minha-melhora
# então abra o PR no GitHub
```

## Estilo de código

- O projeto usa Prettier via Husky (pre-commit) para formatar mudanças staged automaticamente.
- Configure seu editor para usar Prettier (por exemplo: extensão Prettier no VSCode).
- Siga os padrões existentes do código (React 17, hooks e Material-UI v4).

## Testes

- Se você implementar lógica significativa, adicione testes unitários (React Testing Library / Jest quando aplicável).
- Para rodar testes localmente:

```powershell
npm test
# ou
# yarn test
```

## Mensagens de commit

Use mensagens claras. Exemplos:

```
feat: adiciona nova funcionalidade X
fix: corrige bug em Y
docs: atualiza documentação
refactor: refatora componente sem alterar comportamento
```

Adotar Conventional Commits é recomendado, mas não obrigatório para contribuições pequenas.

## Checklist para Pull Request

- [ ] O PR explica o que foi feito e por quê.
- [ ] Testes foram adicionados/atualizados quando necessário.
- [ ] Código está formatado (Prettier) e sem segredos/acessos embutidos.
- [ ] Build local passa (`npm run build`).

## Segurança

- Não inclua senhas, keys ou tokens em commits.
- Para relatar problemas de segurança, contate os mantenedores em privado ou abra uma issue descrevendo o problema.

## Feedback e revisão

- Responda às observações feitas pelos revisores e atualize seu PR quando solicitado.
- Prefira PRs menores e focados — facilitam revisão e aprovação.

## Agradecimento

Obrigado por contribuir! Mesmo pequenas correções de documentação são bem-vindas.

---

Este guia é um ponto de partida e pode ser atualizado pelos mantenedores conforme necessário.
