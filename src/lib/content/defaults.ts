// Conteúdo padrão — transcrito do site atual (apaejoinville.com.br), sem informações novas.
// É usado enquanto ninguém salvou nada pelo painel /admin (ver store.ts).
import type { ISiteContent } from "./types";

export const defaultContent: ISiteContent = {
  contact: {
    phone: "(47) 3431-7400",
    whatsapp: "(47) 99152-4191",
    whatsappMessage: "Entrei em contato pelo site da APAE Joinville, preciso de algumas informações",
    email: "apae@apaejoinville.com.br",
    cnpj: "84.720.861/0001-34",
    foundedAt: "04 de abril de 1965",
    about:
      "APAE “Associação de Pais e Amigos dos Excepcionais de Joinville” foi fundada em 04 de abril de 1965 pela professora Lia Rosa Jardim de Santis, fez história no trabalho com pessoas com deficiência intelectual e múltipla ao longo de décadas.",
    // O site atual usa dois perfis de Instagram diferentes (cabeçalho e rodapé) — confirmar qual é o oficial.
    instagramHandle: "@apaejoinville",
    instagramUrl: "https://www.instagram.com/apaejoinville/",
    facebookHandle: "APAEJoinville",
    facebookUrl: "https://www.facebook.com/APAEJoinville/",
    youtubeName: "APAE Joinville",
    youtubeUrl: "https://www.youtube.com/channel/UCDLy4HwjChygyLJeCuuTq1g",
    addresses: [
      { name: "APAE", street: "Rua José Elias Giuliari, 111 – Boa Vista", city: "Joinville – SC", cep: "89205-310" },
      { name: "APAE Centro Dia", street: "Rua Almirante Barroso, 305 – América", city: "Joinville – SC", cep: "89204-200" },
    ],
    departmentEmails: [
      { label: "APAE", email: "apae@apaejoinville.com.br" },
      { label: "Setor de atendimento clínico", email: "clinica@apaejoinville.com.br" },
      { label: "Setor financeiro", email: "financeiro@apaejoinville.com.br" },
      { label: "Assistente social", email: "social@apaejoinville.com.br" },
      { label: "Setor de telemarketing", email: "tlmk@apaejoinville.com.br" },
      { label: "Centro Dia", email: "centrodia@apaejoinville.com.br" },
      { label: "Coordenação pedagógica", email: "pedagogia@apaejoinville.com.br" },
      { label: "Secretaria", email: "secretaria@apaejoinville.com.br" },
    ],
  },

  home: {
    heroTag: "Seja bem-vindo",
    heroTitle: "Fazendo história com pessoas com deficiência",
    heroHighlight: "intelectual e múltipla",
    servicesTitle: "Atendimento nas três políticas públicas",
    servicesText:
      "Serviços prestados nas três Políticas Públicas — Assistência Social, Saúde e Educação — contribuindo de forma planejada e contínua para a melhoria da qualidade de vida da pessoa com deficiência e suas famílias.",
    historyTitle: "Uma trajetória de conquistas",
    milestones: [
      { year: "1965", text: "Abertura oficial da Escola do Excepcional" },
      { year: "1972", text: "Construção da sede própria no Bairro América" },
      { year: "2004", text: "Inauguração da nova sede no Bairro Boa Vista" },
    ],
    newsTitle: "Acontece na APAE",
    donateTitle: "Doar faz bem para o coração",
    donateText:
      "As doações e campanhas beneficiam diretamente a família apaeana, bem como possibilitam a melhoria nos atendimentos.",
    stats: [
      { prefix: "+", value: 700, decimals: 0, suffix: "", label: "Alunos atendidos" },
      { prefix: "", value: 6, decimals: 0, suffix: "", label: "Ônibus" },
      { prefix: "+", value: 36.2, decimals: 1, suffix: " mil", label: "Atendimentos de saúde por ano" },
    ],
  },

  about: {
    heading: "Desde 1965 ao lado da pessoa com deficiência e sua família",
    missionTexts: [
      "Prestando atendimentos nas mais diversas especialidades: odontologia, neuropediatra, psiquiatria, fonoaudióloga, terapia ocupacional, fisioterapia, psicologia, assistência social e nutrição.",
      "Contribuindo de forma planejada e contínua para a melhoria da qualidade de vida da pessoa com deficiência e suas famílias; buscando a promoção humana, liberdades fundamentais, cidadania e inclusão social. Faz isso lutando muito por recursos financeiros para manter e ampliar estes atendimentos.",
      "Primando pela importância da assistência e auxílio na qualidade de vida, não só aos portadores, mas aos pais e responsáveis por essas pessoas especiais. O faz com o apoio do governo, das empresas e da comunidade. As doações e campanhas beneficiam diretamente a família apaeana, bem como possibilitam a melhoria nos atendimentos.",
    ],
    attendanceTitle: "Assistência Social, Saúde e Educação",
    attendanceText:
      "A cada ano a APAE é ampliada, devido à grande demanda, tendo em vista os serviços prestados nas três Políticas Públicas. Contando com 420 assistidos diariamente, mais os externos, perfazendo um total de 600 assistidos.",
    publicPolicies: ["Assistência Social", "Saúde", "Educação"],
    specialties: [
      "Odontologia",
      "Neuropediatria",
      "Psiquiatria",
      "Fonoaudiologia",
      "Terapia ocupacional",
      "Fisioterapia",
      "Psicologia",
      "Assistência social",
      "Nutrição",
    ],
    programs: [
      "Estimulação Essencial",
      "Serviço Pedagógico Específico",
      "Serviço Pedagógico Ocupacional Iniciação para o Mercado de Trabalho",
      "Oficina Protegida Terapêutica",
      "Qualificação para o Trabalho",
      "Centro de Convivência",
      "Centro Dia",
    ],
    professionals: [
      "Pedagogos",
      "Médicos clínico geral",
      "Neurologista",
      "Psiquiatra",
      "Fisioterapeuta",
      "Terapeuta ocupacional",
      "Psicólogo",
      "Fonoaudiólogo",
      "Dentista",
      "Nutricionista",
      "Assistente social",
    ],
    activities: [
      "Dança",
      "Artes",
      "Educação física",
      "Informática",
      "Curso de auxiliar de panificação",
      "Curso de almoxarifado",
    ],
    structure: [
      "Acessibilidade em todos os ambientes",
      "Salas e equipamentos adaptados",
      "Sala de fisioterapia com tratamento Pediasuit",
      "Laboratório das atividades da vida diária",
      "Jardim sensorial",
      "Horta",
    ],
  },

  // História da APAE — os parágrafos originais, organizados em ordem cronológica
  history: {
    intro:
      "Em 04 de abril de 1965, abria oficialmente a Escola do Excepcional, que, no ano seguinte, receberia o nome de Associação de Pais e Amigos dos Excepcionais – APAE – de Joinville, realizando o sonho da Professora Lia Rosa da Silva Jardim De Santis.",
    chapters: [
      {
        year: "1964",
        title: "O início",
        paragraphs: [
          "Desde 60, a professora Lia era procurada por pais de crianças deficientes, em busca de atendimento, pois naquela época, nenhuma das escolas de Joinville desenvolvia um programa visando a educação dessas crianças. Após ter participado de um curso sobre o excepcional, em 1964, partiu para ação, em busca dessas crianças.",
          "Diante das dificuldades, o primeiro desafio foi encontrar um local para acolher as crianças, conseguindo o porão de uma igreja, na Avenida Procópio Gomes. Iniciou com um grupo de oito alunos, sendo auxiliada por três voluntárias, suas alunas do ensino regular: Albertina Ferraz Tuma, Angelina Jasper e Miriam de Almeida Prado. Mais tarde, conseguiu a permissão do Capitão Henrique, da Igreja Evangélica Exército de Salvação, para usar o galpão da instituição, pois o número de alunos se multiplicava.",
        ],
        image: "historia/foto-antiga-1",
        imageAlt: "Foto antiga da APAE Joinville",
      },
      {
        year: "1965",
        title: "A primeira diretoria",
        paragraphs: [
          "Foi pedir ajuda ao Prefeito Dr. Nilson Wilson Bender, mas, para receber auxílio da Prefeitura precisava criar uma instituição para dar todo o respaldo à escola. Participou de uma das reuniões da Federação Nacional das Apaes e trouxe o Estatuto da Associação de Pais e Amigos dos Excepcionais e assim, reunindo os pais e amigos, formaram a primeira diretoria, sendo o Primeiro Presidente o médico Dr. Lourenço Cianci Filho, que, além de prestar serviços à Apae, também atendia seus alunos gratuitamente; formando com a Psicóloga Dra. Gilda Balssini e a Assistente Social Zeli Ferminiela a equipe técnica da instituição, necessária a organizar a escola como entidade. Pagando as professoras de seu próprio salário, Dona Lia foi a primeira Diretora.",
        ],
        image: "historia/fundadora",
        imageAlt: "Fundadora da APAE Joinville",
      },
      {
        year: "1972",
        title: "A sede própria",
        paragraphs: [
          "Como Entidade organizada legalmente de Utilidade Pública Municipal e Estadual recebeu a doação de um terreno situado à Rua Almirante Barroso, no Bairro América, para construção de sua sede própria, do então Prefeito da época, Dr. Nilson Wilson Bender. A luta continuou, com o apoio dos amigos, pais, construiu a sede em 1972. À medida que o número de alunos aumentava eram ampliadas as suas instalações.",
        ],
        image: "historia/foto-antiga-2",
        imageAlt: "Foto antiga da APAE Joinville",
      },
      {
        year: "1992",
        title: "Um novo terreno",
        paragraphs: [
          "A APAE precisava construir uma nova sede, ganhou um terreno no Bairro Costa e Silva e o Sr. Márcio Ayrton Silva, Presidente na época, pela distância, achou por bem e por interesse da Prefeitura, o Prefeito Luiz Gomes, em 02 de julho de 1992, realizaram a Escritura Pública de Permuta com um terreno situado à Rua Fritz Alt, hoje, Rua José Elias Giuliari, no Bairro Boa Vista.",
          "A caminhada continuou para a construção da nova sede, com apoio dos empresários, amigos a obra se iniciou, mas a mudança de diretoria, as dificuldades com a empreiteira a obra se arrastou até 2002, quando a Professora Lia e os funcionários conseguiram uma nova diretoria para APAE, assumindo o Dr. João Luiz Hernandes Leivas, como Presidente, dispensando a empreiteira e reestruturando o projeto da obra.",
        ],
        image: "",
        imageAlt: "",
      },
      {
        year: "2004",
        title: "A nova sede",
        paragraphs: [
          "Em 2002, foi convidada à Direção da Escola, a Professora Heloisa Walter de Oliveira, sendo que a Professora Lia Rosa da Silva Jardim continuou como Diretora de Honra e Fundadora.",
          "Também em 2002, com o apoio dos empresários, amigos e do Governador Luiz Henrique da Silveira, a obra foi retomada e a primeira etapa foi concluída para a transferência de nossos alunos, sendo inaugurada em 08 de março de 2004.",
        ],
        image: "historia/foto-antiga-3",
        imageAlt: "Foto antiga da APAE Joinville",
      },
    ],
    today: [
      "A cada ano a APAE é ampliada, devido à grande demanda, tendo em vista os serviços prestados nas três Políticas Públicas: Assistência Social, Saúde e Educação. Contando com 420 assistidos diariamente, mais os externos, perfazendo um total de 600 assistidos. Desde a Estimulação Essencial, Serviço Pedagógico Específico, Serviço Pedagógico Ocupacional Iniciação para o Mercado de Trabalho, Oficina Protegida Terapêutica, Qualificação para o Trabalho, Centro de Convivência, temos também o Centro Dia para os que estão em situação de vulnerabilidade social com atendimento integral para todos, com uma equipe de profissionais como pedagogos, médicos clínico geral, neurologista, psiquiatra, fisioterapeuta, terapeuta ocupacional, psicólogo, fonoaudiólogo, dentista, nutricionista e assistente social, ainda a equipe administrativa, motoristas, serventes e cozinheiras.",
      "A APAE oferece aulas de dança, artes, educação física, informática, curso de auxiliar de panificação e almoxarifado. Possui acessibilidade em todos os ambientes, com salas e equipamentos adaptados, como a sala para fisioterapia com o tratamento de Pediasuit, o laboratório das atividades da vida diária, o jardim sensorial e a horta.",
    ],
  },

  team: {
    // Galeria dos Presidentes — mantida exatamente como no site atual
    founder: "Profª Lia Rosa da Silva Jardim De Santis",
    presidents: [
      { period: "1965 a 1966", name: "Dr. Lourenço Cianci Filho" },
      { period: "1967 a 1969", name: "Dr. Osmar Nelson Schroeder" },
      { period: "1970 a 1971", name: "Dr. Lourenço Cianci Filho" },
      { period: "1970 a 1971", name: "Dr. Lothário Milke" },
      { period: "1972 a 1973", name: "Dr. Osmar Nelson Schroeder" },
      { period: "1974 a 1976", name: "Harry Kormann" },
      { period: "1977 a 1976", name: "Eloy Struve" },
      { period: "1979 a 1981", name: "Nilson Rodrigues de Figueiredo" },
      { period: "1982 a 1984", name: "Nilson Rodrigues de Figueiredo" },
      { period: "1986 a 1987", name: "Alcione Gomes de Oliveira" },
      { period: "1988 a 1989", name: "Alcione Gomes de Oliveira" },
      { period: "1989", name: "Marcio Ayrton Silva" },
      { period: "1996 a 1997", name: "Adelar Tiemann" },
      { period: "1998 a 2000", name: "Edio Marques Bueno" },
      { period: "2000 a 2002", name: "Iraci Schmidlin" },
      { period: "2002 a 2004", name: "João Luiz Hernandes Leivas" },
      { period: "2005 a 2006", name: "João Luiz Hernandes Leivas" },
      { period: "2006 a 2007", name: "Paula Cristina Duarte Goes" },
      { period: "2008 a 2010", name: "Heloisa Walter de Oliveira" },
      { period: "2011 a 2013", name: "Heloisa Walter de Oliveira" },
      { period: "2014 a 2016", name: "Jailson de Souza" },
      { period: "2017 a 2019", name: "Heloisa Walter de Oliveira" },
      { period: "2020 a 2022", name: "Heloisa Walter de Oliveira" },
      { period: "2023 a 2025", name: "Neide Gonçalves" },
    ],
    boardPeriod: "2023 / 2025",
    board: [
      { role: "Presidente", name: "Neide Gonçalves" },
      { role: "Vice-Presidente", name: "Sarita Wanka" },
      { role: "1ª Diretora Financeira", name: "Daniele Marta Soares Lima" },
      { role: "1ª Secretária", name: "Danieli Tissi Reche" },
      { role: "2ª Secretária", name: "Cristiane Lopes de Sá Biedermann" },
      { role: "Diretora de Patrimônio", name: "Talita de Villa" },
      { role: "Diretora Social", name: "Natany Paradela" },
    ],
    councils: [
      {
        title: "Conselho de Administração",
        members: [
          "Claudete Moreira dos Prodígios",
          "Elisabete Barbara R. Rowoldt",
          "Jecemeri Andréa Weber Lopes",
          "Betty Vaz",
          "Thiago da Silva da Cruz",
          "Guilherme Biedermann",
          "Domingos Vicenti Sobrinho",
        ],
      },
      { title: "Conselho Fiscal — Titulares", members: ["Gabriel Lima da Silva", "Liane Muller", "Simone Budal da Silva"] },
      {
        title: "Conselho Fiscal — Suplentes",
        members: ["Marisete de Fátima da Silva Borges", "Glizeide Barbosa Klein", "Tiago da Silva"],
      },
    ],
  },

  donation: {
    pixKey: "84.720.861/0001-34",
    pixKeyType: "CNPJ",
    bank: "Banco do Brasil",
    agency: "3155-0",
    account: "4260-9",
  },

  // Notícias publicadas no site atual (apaejoinville.com.br/noticias)
  news: [
    {
      slug: "apae-de-joinville-realiza-o-projeto-atividade-fisica-para-todos-por-meio-da-lei-de-incentivo-ao-esporte",
      title: "APAE de Joinville realiza o projeto Atividade Física Para Todos por meio da Lei de Incentivo ao Esporte",
      date: "2026-08-19",
      excerpt:
        "A APAE realiza o projeto Atividade Física Para Todos – Ano I, que promove aulas de ginástica e musculação para adultos com deficiência intelectual.",
      cover: "noticias/2026-08-19-10b",
      paragraphs: [
        "A Associação de Pais e Amigos dos Excepcionais de Joinville – APAE realiza o projeto Atividade Física Para Todos – Ano I, que promove aulas de ginástica e musculação para adultos com deficiência intelectual, reafirmando seu compromisso com a inclusão, a saúde e a qualidade de vida do público atendido no município de Joinville/SC.",
        "A iniciativa é viabilizada por meio da Lei de Incentivo ao Esporte, do Ministério do Esporte, e conta com o fundamental apoio das patrocinadoras Cristal Master Indústria e Comércio Ltda. e Selbetti Tecnologia S.A., empresas que acreditam no poder transformador do esporte como ferramenta de inclusão social.",
        "Atualmente, o projeto atende 26 adultos com deficiência intelectual, com idades entre 19 e 73 anos, divididos em duas turmas que realizam atividades três vezes por semana às segundas, quartas e sextas-feiras, no período matutino, sempre sob a orientação de professor de Educação Física especialmente contratado para essa finalidade.",
        "Com os recursos do projeto, a APAE mantém uma sala de treinamento climatizada e acessível, equipada com esteiras, bicicletas ergométricas, estações de musculação, halteres, caneleiras e demais materiais adquiridos por meio da iniciativa, além dos uniformes utilizados pelos participantes durante as aulas.",
        "Com a missão de promover a saúde, o bem-estar, a autonomia e a integração social dos participantes, o projeto Atividade Física Para Todos – Ano I segue gerando resultados expressivos: os beneficiários desenvolvem aspectos físicos e cognitivos, fortalecem a sociabilidade e incorporam a prática de atividade física à sua rotina, mantendo elevada assiduidade nas atividades.",
        "A APAE agradece às patrocinadoras, ao Ministério do Esporte, aos profissionais envolvidos e às famílias que confiam no projeto. Juntos, seguimos construindo uma sociedade mais justa, inclusiva e igualitária, onde o esporte se consolida como uma poderosa ferramenta de transformação, superação e cidadania.",
      ],
      gallery: ["noticias/2026-08-19-08", "noticias/2026-08-19-09", "noticias/2026-08-19-10", "noticias/2026-08-19-10b"],
    },
    {
      slug: "2o-encontro-de-maes-atipicas",
      title: "2º encontro de mães atípicas",
      date: "2023-03-16",
      excerpt:
        "Nos dias 28 e 29 de março haverá o 2º Encontro de Mães Atípicas na Apae de Joinville, voltado às mães e responsáveis por pessoas com TEA.",
      // A imagem desta notícia está quebrada (404) no site atual
      cover: "",
      paragraphs: [
        "Nos dias 28 e 29 de março haverá o 2º Encontro de Mães Atípicas na Apae de Joinville. A ação está sendo promovida pelo Conselho Municipal dos Direitos da Mulher, Secretaria de Assistência Social, Unisociesc e Apae e é voltada às mães e responsáveis por pessoas com o transtorno do espectro autista (TEA).",
        "O evento contará com a palestra da psicóloga Dra. Ana Carolina Wolf, que abordará o autismo, e dos psicólogos da Unisociesc Ana Paula Grams e Fidêncio, que vão fazer uma roda de conversa sobre mulher e maternidade atípica.",
        "O encontro do dia 28 de março funcionará no horário das 8h às 10h30 e no dia 29 de março das 14h às 16h30, havendo café e sorteio de brindes aos participantes.",
      ],
      gallery: [],
    },
  ],

  // Eventos — o único evento divulgado no site atual
  events: [
    {
      id: "2o-encontro-de-maes-atipicas",
      title: "2º Encontro de Mães Atípicas",
      place: "APAE de Joinville",
      sessions: [
        { date: "2023-03-28", time: "8h às 10h30" },
        { date: "2023-03-29", time: "14h às 16h30" },
      ],
      description:
        "Palestra da psicóloga Dra. Ana Carolina Wolf sobre autismo e roda de conversa sobre mulher e maternidade atípica com os psicólogos da Unisociesc Ana Paula Grams e Fidêncio. Café e sorteio de brindes aos participantes.",
      organizers: "Conselho Municipal dos Direitos da Mulher, Secretaria de Assistência Social, Unisociesc e Apae",
      newsSlug: "2o-encontro-de-maes-atipicas",
    },
  ],
};
