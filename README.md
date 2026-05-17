# Corrigir WebSocket que Vaza Memória em SPA

## Objetivo

Componente React que cria conexão WebSocket mas nunca fecha ao desmontar. Após navegar 20x na página, há 20 conexões abertas. Corrija o cleanup e reconexão.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
