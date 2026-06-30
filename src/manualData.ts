export interface Rule {
  id: number;
  title: string;
  description: string;
}

export const COMPANY_NAME = "Baron's Car";

export const WORK_HOURS = {
  weekday: "Segunda a sexta: 08:00 às 18:00 (com 1h de intervalo de almoço)",
  saturday: "Sábado: 08:00 às 12:00",
  fullText: "Segunda a sexta 08:00 às 18:00 (1h almoço). Sábado 08:00 às 12:00."
};

export const RULES: Rule[] = [
  {
    id: 1,
    title: "Cumprir jornada e registrar ponto",
    description: "Cumprir integralmente a jornada de trabalho contratual e efetuar obrigatoriamente o registro de ponto nas entradas e saídas."
  },
  {
    id: 2,
    title: "Atrasos recorrentes",
    description: "Atrasos frequentes ou sem justificativa plausível poderão acarretar a aplicação de medidas disciplinares cabíveis (advertências, suspensões, etc.)."
  },
  {
    id: 3,
    title: "Comunicação de faltas",
    description: "Todas as ausências do trabalho devem ser comunicadas de forma imediata e direta ao respectivo gestor da área."
  },
  {
    id: 4,
    title: "Faltas injustificadas",
    description: "As ausências que não forem devidamente justificadas por lei ou autorizadas resultarão nos descontos legais correspondentes em folha de pagamento."
  },
  {
    id: 5,
    title: "Envio de atestado médico",
    description: "O atestado médico válido deve ser entregue ou enviado digitalmente ao departamento de RH no prazo improrrogável de até 48 horas a contar da sua emissão."
  },
  {
    id: 6,
    title: "Aviso de consultas médicas",
    description: "Sempre que houver agendamentos de consultas médicas, exames ou procedimentos, o colaborador deve informar previamente ao gestor com a maior antecedência possível."
  },
  {
    id: 7,
    title: "Horas extras autorizadas",
    description: "A realização de horas extras de trabalho é restrita e somente permitida mediante autorização expressa prévia do gestor ou diretoria."
  },
  {
    id: 8,
    title: "Intervalo de almoço",
    description: "O intervalo obrigatório de 1 (uma) hora de almoço deve ser rigorosamente respeitado, não sendo permitida a sua redução sem amparo legal."
  },
  {
    id: 9,
    title: "Uso obrigatório de EPIs",
    description: "É obrigatório o uso correto de todos os Equipamentos de Proteção Individual (EPIs) fornecidos pela empresa para as atividades que assim o exigirem."
  },
  {
    id: 10,
    title: "Uso correto do uniforme",
    description: "O colaborador deve apresentar-se ao trabalho devidamente uniformizado, zelando pela limpeza, conservação e apresentação pessoal do vestuário."
  },
  {
    id: 11,
    title: "Zelo por ferramentas e patrimônio",
    description: "Zelar com o máximo de cuidado pelas ferramentas de trabalho, equipamentos, veículos e todo o patrimônio físico e intelectual da Baron's Car."
  },
  {
    id: 12,
    title: "Respeito mútuo",
    description: "Manter postura ética, de respeito mútuo, cordialidade e profissionalismo com todos os colegas de equipe e com os clientes da empresa."
  },
  {
    id: 13,
    title: "Uso de aparelho celular",
    description: "O uso de celular particular durante o expediente é restrito e deve ser feito apenas em situações de urgência ou expressamente permitidas."
  },
  {
    id: 14,
    title: "Holerite digital",
    description: "O demonstrativo de pagamento (holerite) estará disponível mensalmente de forma digital no Portal do Colaborador Baron's Car."
  },
  {
    id: 15,
    title: "Sigilo de senha do Portal",
    description: "Cada colaborador é o único responsável pela guarda e sigilo de sua senha pessoal de acesso ao Portal do Colaborador."
  },
  {
    id: 16,
    title: "Atualização cadastral",
    description: "Manter todos os seus dados cadastrais (endereço, telefone, estado civil, documentos, dependentes) rigorosamente atualizados junto ao RH."
  },
  {
    id: 17,
    title: "Solicitações de férias",
    description: "As solicitações e agendamentos de férias devem ser programados e solicitados por meio do RH e registrados no Portal do Colaborador conforme políticas internas."
  },
  {
    id: 18,
    title: "Segurança do trabalho",
    description: "Seguir rigorosamente todas as normas, treinamentos e orientações de segurança e medicina do trabalho estabelecidas pela empresa."
  },
  {
    id: 19,
    title: "Políticas internas e CLT",
    description: "Cumprir fielmente todas as demais políticas internas da empresa, regulamentos de conduta e as leis previstas na CLT (Consolidação das Leis do Trabalho)."
  },
  {
    id: 20,
    title: "Penalidades e advertências",
    description: "O descumprimento de qualquer uma destas regras poderá resultar na aplicação de advertências verbais ou escritas, suspensões ou desligamento, conforme a gravidade e legislação vigente."
  }
];

export const MANUAL_TEXT = `
BARON'S CAR - Manual de RH e Regulamento Interno

Horário de Funcionamento e Jornada:
- Segunda a sexta: 08:00 às 18:00 (com 1 hora de almoço)
- Sábado: 08:00 às 12:00

REGRAS E REGULAMENTOS:
${RULES.map(r => `Regra ${r.id}. ${r.title}: ${r.description}`).join("\n")}

DECLARAÇÃO DE CIÊNCIA:
"Declaro que recebi, li e compreendi o Manual de RH da Baron's Car, comprometendo-me a cumprir suas normas."
`;
