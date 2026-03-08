export const motivationalQuotes = [
  "A cada dia limpo, seu cérebro se reconecta. Você está literalmente se reconstruindo.",
  "Disciplina é escolher o que você quer mais sobre o que você quer agora.",
  "A batalha mais difícil é a que acontece dentro de você — e você está vencendo.",
  "Não é fraqueza pedir ajuda. É força reconhecer o que precisa mudar.",
  "Cada tentação superada é uma prova do seu poder. Você é mais forte do que pensa.",
  "O vício promete prazer e entrega vazio. A liberdade promete desafio e entrega plenitude.",
  "Sua mente é o campo de batalha. Cada dia sóbrio é uma vitória conquistada.",
  "Foco no próximo passo. Não nos 90 dias — no próximo momento.",
  "O homem que domina a si mesmo domina o mundo.",
  "Você não é seus impulsos. Você é a escolha que faz quando eles aparecem.",
  "Recomeçar não é falhar. É ter coragem de tentar de novo.",
  "A dor de crescer é temporária. A dor de não crescer é permanente.",
  "Seu cérebro pode ser reprogramado. Ciência comprova. Continue.",
  "Clareza mental, energia e propósito — esses são os frutos da sua liberdade.",
  "Cada 'não' para o vício é um 'sim' para quem você está se tornando.",
  "A força não é a ausência de tentação. É agir com propósito apesar dela.",
  "Você merece viver em liberdade. Lute por isso hoje.",
  "Um dia de cada vez. Uma hora de cada vez. Um momento de cada vez.",
  "O melhor momento para mudar foi ontem. O segundo melhor momento é agora.",
  "Sua jornada inspira mais pessoas do que você imagina. Continue.",
  "Identidade define comportamento. Você é um homem livre — aja como tal.",
  "O progresso não é linear. Quedas fazem parte. O que importa é levantar.",
]

export function getDailyQuote(): string {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  )
  return motivationalQuotes[dayOfYear % motivationalQuotes.length]
}

export interface Exercise {
  id: string
  category: 'mental' | 'fisico' | 'social' | 'espiritual'
  title: string
  description: string
  duration: string
  icon: string
}

export const exercises: Exercise[] = [
  // Mental
  {
    id: 'med-5',
    category: 'mental',
    title: 'Meditação de 5 minutos',
    description: 'Sente-se confortavelmente, feche os olhos e foque na sua respiração. Quando pensamentos aparecerem, observe-os sem julgamento e retorne ao foco.',
    duration: '5 min',
    icon: '🧘',
  },
  {
    id: 'journal',
    category: 'mental',
    title: 'Journaling matinal',
    description: 'Escreva 3 páginas de fluxo de consciência ao acordar. Não edite, apenas escreva. Ideal para esvaziar a mente e ganhar clareza sobre seus sentimentos.',
    duration: '10–15 min',
    icon: '📓',
  },
  {
    id: 'visualization',
    category: 'mental',
    title: 'Visualização do futuro',
    description: 'Feche os olhos e visualize com detalhes quem você será após 90 dias limpos — sua energia, seus relacionamentos, sua autoestima. Sinta isso como real.',
    duration: '7 min',
    icon: '🔮',
  },
  {
    id: 'cold-shower',
    category: 'mental',
    title: 'Banho frio',
    description: 'Termine seu banho com 60–90 segundos de água fria. Aumenta dopamina, reduz ansiedade e fortalece a disciplina. Respire fundo antes de ligar o frio.',
    duration: '2 min',
    icon: '🧊',
  },
  {
    id: 'gratitude',
    category: 'mental',
    title: 'Lista de gratidão',
    description: 'Escreva 5 coisas pelas quais você é grato hoje. Seja específico. Gratidão reorienta o cérebro do modo de escassez para o modo de abundância.',
    duration: '5 min',
    icon: '🙏',
  },
  // Físico
  {
    id: 'pushups',
    category: 'fisico',
    title: '20 flexões na tentação',
    description: 'Quando sentir o impulso, imediatamente deça para o chão e faça 20 flexões. O esforço físico redireciona a energia e a dopamina para um canal saudável.',
    duration: '2 min',
    icon: '💪',
  },
  {
    id: 'walk',
    category: 'fisico',
    title: 'Caminhada de 20 minutos',
    description: 'Saia de casa e caminhe sem celular. Prefira parques ou áreas verdes. Movimento físico aumenta BDNF (fator neurotrófico), essencial para reparar o cérebro.',
    duration: '20 min',
    icon: '🚶',
  },
  {
    id: 'workout',
    category: 'fisico',
    title: 'Treino de força',
    description: 'Musculação, calistenia ou qualquer treino de resistência. Eleva testosterona naturalmente, melhora autoestima e cria um ciclo de disciplina saudável.',
    duration: '30–45 min',
    icon: '🏋️',
  },
  // Social
  {
    id: 'call-friend',
    category: 'social',
    title: 'Ligar para um amigo',
    description: 'Ligue (não mande mensagem) para alguém de confiança. A conexão humana real ativa a ocitocina e reduz o isolamento que alimenta o vício.',
    duration: '10–15 min',
    icon: '📞',
  },
  {
    id: 'leave-home',
    category: 'social',
    title: 'Sair de casa',
    description: 'Vá a um café, biblioteca, parque ou shopping. Trocar o ambiente físico quebra o padrão de comportamento viciante e reduz o risco de recaída.',
    duration: '30+ min',
    icon: '🚪',
  },
  {
    id: 'accountability',
    category: 'social',
    title: 'Check-in com parceiro',
    description: 'Envie uma mensagem ou ligue para seu parceiro de responsabilidade relatando como foi seu dia. Accountability aumenta taxa de sucesso em até 65%.',
    duration: '5 min',
    icon: '🤝',
  },
  // Espiritual
  {
    id: 'prayer',
    category: 'espiritual',
    title: 'Oração / meditação profunda',
    description: 'Reserve um momento para orar, meditar profundamente ou se conectar com algo maior que você. Entregue suas lutas e renove seu propósito.',
    duration: '10 min',
    icon: '✨',
  },
  {
    id: 'reading',
    category: 'espiritual',
    title: 'Leitura edificante',
    description: 'Leia um livro de desenvolvimento pessoal, estoicismo, espiritualidade ou qualquer obra que nutra sua mente. Sugestões: Bíblia, Marco Aurélio, Viktor Frankl.',
    duration: '20 min',
    icon: '📖',
  },
  {
    id: 'nature',
    category: 'espiritual',
    title: 'Contemplação na natureza',
    description: 'Vá a um parque, jardim ou qualquer espaço natural. Observe ao redor sem o celular. A natureza recalibra o sistema nervoso e reduz o cortisol.',
    duration: '15 min',
    icon: '🌿',
  },
  {
    id: 'purpose',
    category: 'espiritual',
    title: 'Reflexão de propósito',
    description: 'Escreva: Por que estou fazendo isso? Quem eu quero ser? Qual é meu legado? Conectar-se ao seu "por quê" é o combustível mais duradouro para a mudança.',
    duration: '10 min',
    icon: '🎯',
  },
]

export const categoryLabels: Record<Exercise['category'], string> = {
  mental: 'Mental',
  fisico: 'Fisico',
  social: 'Social',
  espiritual: 'Espiritual',
}

export const categoryColors: Record<Exercise['category'], string> = {
  mental: 'from-violet-600/20 to-purple-600/10 border-violet-500/30',
  fisico: 'from-orange-600/20 to-red-600/10 border-orange-500/30',
  social: 'from-pink-600/20 to-rose-600/10 border-pink-500/30',
  espiritual: 'from-amber-600/20 to-yellow-600/10 border-amber-500/30',
}

export const categoryBadgeColors: Record<Exercise['category'], string> = {
  mental: 'bg-violet-500/20 text-violet-300 border border-violet-500/30',
  fisico: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
  social: 'bg-pink-500/20 text-pink-300 border border-pink-500/30',
  espiritual: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
}

export interface Badge {
  id: string
  title: string
  subtitle: string
  icon: string
  requiredDays: number
  bgFrom: string
  bgTo: string
  borderColor: string
}

export const badges: Badge[] = [
  {
    id: 'day1',
    title: 'Primeiro Passo',
    subtitle: '1 dia limpo',
    icon: '🌱',
    requiredDays: 1,
    bgFrom: 'rgba(22,163,74,0.28)',
    bgTo: 'rgba(16,185,129,0.12)',
    borderColor: 'rgba(34,197,94,0.35)',
  },
  {
    id: 'week1',
    title: 'Uma Semana',
    subtitle: '7 dias limpos',
    icon: '⚡',
    requiredDays: 7,
    bgFrom: 'rgba(37,99,235,0.28)',
    bgTo: 'rgba(6,182,212,0.12)',
    borderColor: 'rgba(59,130,246,0.35)',
  },
  {
    id: 'week2',
    title: 'Duas Semanas',
    subtitle: '14 dias limpos',
    icon: '🔥',
    requiredDays: 14,
    bgFrom: 'rgba(234,88,12,0.28)',
    bgTo: 'rgba(217,119,6,0.12)',
    borderColor: 'rgba(249,115,22,0.35)',
  },
  {
    id: 'month1',
    title: 'Um Mês',
    subtitle: '30 dias limpos',
    icon: '💎',
    requiredDays: 30,
    bgFrom: 'rgba(124,58,237,0.28)',
    bgTo: 'rgba(109,40,217,0.12)',
    borderColor: 'rgba(139,92,246,0.35)',
  },
  {
    id: 'days90',
    title: '90 Dias — Livre',
    subtitle: 'Reprogramação completa',
    icon: '👑',
    requiredDays: 90,
    bgFrom: 'rgba(234,179,8,0.30)',
    bgTo: 'rgba(217,119,6,0.15)',
    borderColor: 'rgba(250,204,21,0.45)',
  },
]
