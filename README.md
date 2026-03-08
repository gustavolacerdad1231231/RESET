# RESET — Recupere seu Poder

App de recuperação de vício em pornografia. Construa sua liberdade, dia após dia.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Estilo**: Tailwind CSS + CSS customizado
- **Fontes**: Syne (display) + DM Sans (corpo) via Google Fonts
- **Deploy**: Vercel
- **Dados**: localStorage (sem backend, sem login)

## Funcionalidades

- **Dashboard** com contador de dias e progresso de reprogramação cerebral
- **Botão de emergência** acessível em todas as telas
- **Check-in diário** com histórico dos últimos 7 dias
- **Página de progresso** com medalhas e estatísticas
- **Biblioteca de exercícios** com 15 atividades categorizadas
- **Exercício de respiração** animado na página de emergência
- **Frases motivacionais** rotativas por dia
- **Dados persistidos** no localStorage do navegador

## Deploy na Vercel (3 passos)

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar localmente (opcional)

```bash
npm run dev
```

Acesse `http://localhost:3000`

### 3. Deploy na Vercel

**Opção A — Via CLI:**
```bash
npm i -g vercel
vercel
```

**Opção B — Via GitHub:**
1. Suba o código para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com) e clique em "New Project"
3. Importe o repositório — a Vercel detecta Next.js automaticamente
4. Clique em "Deploy"

> Nenhuma variável de ambiente é necessária. O app funciona 100% no cliente.

## Estrutura do projeto

```
RESET/
├── app/
│   ├── layout.tsx          # Layout raiz
│   ├── page.tsx            # Home / Dashboard
│   ├── globals.css         # Estilos globais
│   ├── emergencia/
│   │   └── page.tsx        # Botão de emergência
│   ├── checkin/
│   │   └── page.tsx        # Check-in diário
│   ├── progresso/
│   │   └── page.tsx        # Progresso e medalhas
│   └── exercicios/
│       └── page.tsx        # Biblioteca de exercícios
├── components/
│   ├── EmergencyButton.tsx # Botão fixo no rodapé
│   ├── BottomNav.tsx       # Navegação inferior
│   └── CircularProgress.tsx # Círculo de progresso animado
├── lib/
│   ├── store.ts            # Hook de estado (localStorage)
│   └── data.ts             # Dados: frases, exercícios, medalhas
├── next.config.js
├── tailwind.config.ts
└── package.json
```

## Estrutura de dados (localStorage)

```json
{
  "startDate": "2024-01-01",
  "currentStreak": 12,
  "longestStreak": 15,
  "totalDays": 30,
  "emergencyUses": 5,
  "emergencyWins": 4,
  "checkIns": [
    { "date": "2024-01-01", "kept": true }
  ],
  "lastCheckIn": "2024-01-12"
}
```
