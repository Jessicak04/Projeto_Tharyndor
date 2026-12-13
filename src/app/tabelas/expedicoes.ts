
export interface Expedicao {
  id: string;
  nome: string;
  'nível_mínimo': number;
  profissao_id: string;
  descricao: string;
  imagem_url: string;
}

export const expedicoes: Expedicao[] = [
  {
    id: 'abismo_éter',
    nome: 'Abismo do Éter',
    'nível_mínimo': 27,
    profissao_id: 'pescador',
    descricao: 'Uma vastidão de energia azulada e pulsante que marca o limite entre o mundo físico e o esquecimento, a água aqui é puro potencial mágico, densa o suficiente para sustentar apenas aqueles cuja força de vontade é inabalável.',
    imagem_url: 'abismoeter.jpg'
  },
  {
    id: 'acampamento_entreposto',
    nome: 'Acampamento Entreposto',
    'nível_mínimo': 17,
    profissao_id: 'mercenario',
    descricao: 'Uma fortaleza móvel feita de tendas reforçadas e pedaços de madeira na fronteira de terras selvagens. É um ponto de encontro entre facções criminosas, que se reunem para discutir grandes planos.',
    imagem_url: 'acampamentoentreposto.png'
  },
  {
    id: 'acervo_arquimago',
    nome: 'Acervo do Arquimago',
    'nível_mínimo': 13,
    profissao_id: 'escriba',
    descricao: 'Um local onde os livros não apenas contêm magia, mas são mágicos, estantes flutuam para se reorganizar e páginas sussurram quando alguém passa. O escriba lida com pergaminhos que mudam de conteúdo conforme a lua, exigindo foco mental para transcrever fórmulas arcanas voláteis.',
    imagem_url: 'acervoarquimago.png'
  },
  {
    id: 'alfandega_miraculosa',
    nome: 'Alfândega Miraculosa',
    'nível_mínimo': 19,
    profissao_id: 'mercenario',
    descricao: 'Um caminho escondido em cada cidade, podendo ser acessada através de passagens secretas, mercenários usam para controlar o fluxo de mercadorias, a segurança é mágica e implacável, dizem que quem controla este posto controla a economia da região.',
    imagem_url: 'alfandegamiraculosa.jpg'
  },
  {
    id: 'arquipélado_chronos',
    nome: 'Arquipélado de Chronos',
    'nível_mínimo': 25,
    profissao_id: 'pescador',
    descricao: 'Ilhas que existem em diferentes fluxos temporais, em um momento a água é calma, no próximo é uma tormenta de eras passadas, é muito fácil conseguir se perder por aqui.',
    imagem_url: 'arquipelagochronos.jpg'
  },
  {
    id: 'atlantis',
    nome: 'Atlantis',
    'nível_mínimo': 17,
    profissao_id: 'escriba',
    descricao: 'A lendária cidade submersa onde o conhecimento é preservado em cristais e placas de coral. A luz azulada do oceano ilumina textos que narram a origem do mundo, para um escriba de alto nível, este lugar oferece a chance de registrar segredos esquecidos por todos os seres da superfície, em um ambiente de majestade eterna.',
    imagem_url: 'atlantis.png'
  },
  {
    id: 'becos_porta_molin',
    nome: 'Becos de Porta-Molin',
    'nível_mínimo': 1,
    profissao_id: 'mercenario',
    descricao: 'Ruas estreitas e úmidas onde o sol mal toca o chão. Entre caixotes empilhados e varais de roupas, pequenos serviços de proteção e cobranças simples são resolvidos, é o lugar onde os novatos aprendem a manter as costas na parede e a mão na bolsa.',
    imagem_url: 'becosportamolin.jpg'
  },
  {
    id: 'biblioteca_atab',
    nome: 'Biblioteca de Atab',
    'nível_mínimo': 5,
    profissao_id: 'escriba',
    descricao: 'Uma estrutura robusta esculpida em pedra, onde o cheiro de tinta fresca e couro antigo domina o ar, Atab é conhecida por seus registros genealógicos e tratados de botânica. O escriba aqui deve navegar por corredores repletos de índices complexos para encontrar crônicas de cidades vizinhas.',
    imagem_url: 'bibliotecadeatab.jpg'
  },
  {
    id: 'biblioteca_barak',
    nome: 'Biblioteca de Barak',
    'nível_mínimo': 15,
    profissao_id: 'escriba',
    descricao: 'Uma fortaleza de conhecimento encravada nas profundezas de uma fortaleza subterrânea. Barak guarda os segredos militares e as leis fundamentais de eras passadas, o silêncio é pesado e os tomos são protegidos por capas de metal e correntes, guardando verdades que poucos têm permissão para ler.',
    imagem_url: 'bibliotecabarak.jpg'
  },
  {
    id: 'bosque_cerejeiras',
    nome: 'Bosque Das Cerejeiras',
    'nível_mínimo': 1,
    profissao_id: 'cozinheiro',
    descricao: 'Uma pequena floresta onde cerejeiras antigas florescem o ano inteiro, o ar é perfumado e leve, preenchido pelo movimento constante de pétalas rosadas que caem formando um tapete rosado. É o local ideal para iniciantes coletarem ingredientes simples e admirarem a fauna pacífica que habita o arvoredo.',
    imagem_url: 'cerejeiras.jpg'
  },
  {
    id: 'bosque_cerejeiras_alquimista',
    nome: 'Bosque das Cerejeiras',
    'nível_mínimo': 1,
    profissao_id: 'alquimista',
    descricao: 'Uma pequena floresta onde cerejeiras antigas florescem o ano inteiro, o ar é perfumado e leve, preenchido pelo movimento constante de pétalas rosadas que caem formando um tapete rosado. É o local ideal para iniciantes coletarem ingredientes simples e admirarem a fauna pacífica que habita o arvoredo.',
    imagem_url: 'cerejeiras.jpg'
  },
  {
    id: 'caldeira_ignis',
    nome: 'Caldeira de Ignis',
    'nível_mínimo': 15,
    profissao_id: 'pescador',
    descricao: 'Águas próximas a vulcões onde a temperatura sobe drasticamente, o mar ferve em pontos específicos e o pescador precisa de linhas resistentes ao calor. As espécies capturadas aqui possuem escamas rígidas como armaduras, adaptadas ao calor extremo.',
    imagem_url: 'caldeiraignis.jpg'
  },
  {
    id: 'caverna_ecoante',
    nome: 'A Caverna Ecoante',
    'nível_mínimo': 1,
    profissao_id: 'minerador',
    descricao: 'Uma gruta natural de fácil acesso, com tetos altos e paredes de calcário, é o local ideal para iniciantes aprenderem a ler as batidas da picareta contra a pedra macia.',
    imagem_url: 'cavernaecoante.jpg'
  },
  {
    id: 'chacara_bolk',
    nome: 'Chacará Bolk',
    'nível_mínimo': 5,
    profissao_id: 'cozinheiro',
    descricao: 'Terras vastas e bem cuidadas que exalam o vigor da vida rural, entre cercas de madeira e moinhos de vento, as plantações estendem-se até onde a vista alcança. A família Bolk garante um ambiente seguro para o trabalho de campo e o estudo da agricultura.',
    imagem_url: 'chacarabolk.jpg'
  },
  {
    id: 'clareira_solitaria',
    nome: 'A Clareira Solitária',
    'nível_mínimo': 13,
    profissao_id: 'alquimista',
    descricao: 'Um santuário natural onde o tempo parece ter parado, a floresta se abre para revelar um círculo perfeito de grama macia e raízes ancestrais que emergem da terra como veias, além de um grande lagose mostrando na paisagem. Pequenos globos de luz flutuam no ar, atraídos pela alta concentração de energia mágica, tornando-o o local ideal para encontrar ingredientes instáveis e raros.',
    imagem_url: 'clareirasolitaria.jpg'
  },
  {
    id: 'corredeiras_mithril',
    nome: 'Corredeiras de Mithril',
    'nível_mínimo': 17,
    profissao_id: 'joalheiro',
    descricao: 'Águas violentas e brancas que rugem sobre rochas de um brilho metálico azulado, o lendário Mithril se desprende das paredes da montanha e é carregado pela força da água. Apenas um joalheiro mestre consegue coletar esses fragmentos indestrutíveis e gemas perfeitas, como diamantes, em meio à fúria e ao esplendor dessas águas.',
    imagem_url: 'corredeirasmithril.png'
  },
  {
    id: 'delta_amargoso',
    nome: 'Delta Amargoso',
    'nível_mínimo': 7,
    profissao_id: 'pescador',
    descricao: 'Onde o rio se torna um labirinto de canais e águas salobras, o ar é carregado com o cheiro de sal e lodo, e a vegetação de mangue cria esconderijos perfeitos para espécies robustas, é um teste de resistência, onde a maré muda constantemente e exige atenção ao ritmo da água.',
    imagem_url: 'deltaamargoso.jpg'
  },
  {
    id: 'delta_dragao_perdido',
    nome: 'O Delta do Ouro Perdido',
    'nível_mínimo': 15,
    profissao_id: 'joalheiro',
    descricao: 'Um emaranhado de canais onde a correnteza desacelera e deposita a riqueza de montanhas distantes. O brilho dourado é visível entre as raízes submersas e o lodo fértil, mas aqui exige técnica para conseguir extrair algo dos canais.',
    imagem_url: 'deltaouroperdido.jpg'
  },
  {
    id: 'esconderijo_caramujo',
    nome: 'Esconderijo Caramujo',
    'nível_mínimo': 23,
    profissao_id: 'mercenario',
    descricao: 'Uma fortaleza construída em um lugar remoto, feita com diversas escadas internas em espirais, um local quase impossível de localizar, usado como refúgio para os maiores criminosos.',
    imagem_url: 'esconderijocaramujo.jpg'
  },
  {
    id: 'estrada_passo_largo',
    nome: 'Estrada do Passo-Largo',
    'nível_mínimo': 3,
    profissao_id: 'mercenario',
    descricao: 'Uma rota comercial vital, mas cheia de pontos cegos. Entre árvores baixas e curvas fechadas, mercenários são contratados para escoltar caravanas ou garantir que "pedágios" não oficiais sejam pagos, o horizonte é amplo, mas o perigo vem de quem se esconde no matagal.',
    imagem_url: 'estradapassolargo.jpg'
  },
  {
    id: 'floresta_dragao_negro',
    nome: 'A Floresta do Dragão Negro',
    'nível_mínimo': 17,
    profissao_id: 'alquimista',
    descricao: 'Um domínio de sombras e silêncio absoluto, a flora aqui se adaptou à influência de uma força antiga: as folhas possuem um brilho opaco e a seiva das árvores é densa como piche, o ar tem um toque acre, e as propriedades alquímicas das plantas encontradas sob os troncos retorcidos são tão potentes quanto perigosas, alteradas para sempre pela presença de alguma criatura.',
    imagem_url: 'florestadragaonegro.jpg'
  },
  {
    id: 'fossa_sombras',
    nome: 'Fossa das Sombras',
    'nível_mínimo': 13,
    profissao_id: 'pescador',
    descricao: 'Uma região onde a luz do sol morre muito antes de atingir o fundo, as águas são gélidas e escuras, e o que morde a isca costuma ter luz própria ou sentidos aguçados pela escuridão. O silêncio aqui é absoluto, interrompido apenas pelo esticar da corda.',
    imagem_url: 'fossadassombras.jpg'
  },
  {
    id: 'galeria_lumen',
    nome: 'Galeria de Lúmen',
    'nível_mínimo': 1,
    profissao_id: 'escriba',
    descricao: 'Um salão arejado com janelas altas que permitem a entrada de luz solar constante, estantes de carvalho abrigam pergaminhos básicos e mapas regionais. É o lugar perfeito para aprendizes praticarem a caligrafia e a cópia de textos simples em um ambiente de absoluta paz e claridade.',
    imagem_url: 'galerialumen.jpg'
  },
  {
    id: 'ilha_morte',
    nome: 'Ilha da Morte',
    'nível_mínimo': 25,
    profissao_id: 'mercenario',
    descricao: 'Um rochedo cercado por tempestades e naufrágios de eras passadas. O solo é feito de ossos e promessas quebradas, apenas os mercenários que já não temem a própria vida vêm aqui para cumprir contratos de extermínio.',
    imagem_url: 'ilhamorte.jpg'
  },
  {
    id: 'lagoa_estelar',
    nome: 'Lagoa Estelar',
    'nível_mínimo': 17,
    profissao_id: 'pescador',
    descricao: 'Uma bacia isolada cujas águas refletem o cosmos com clareza perfeita, mesmo durante o dia, peixes que parecem feitos de constelações nadam entre corais luminosos, é como ver o próprio céu ao olhar para água.',
    imagem_url: 'lagoaestelar.jpg'
  },
  {
    id: 'mar_arauto',
    nome: 'Mar do Arauto',
    'nível_mínimo': 9,
    profissao_id: 'pescador',
    descricao: 'Águas agitadas de um azul profundo que batem contra encostas rochosas, o vento sopra constante, trazendo o aviso de tempestades distantes. Aqui, a pesca exige força física e equipamentos reforçados para lidar com peixes predadores que lutam com ferocidade contra o anzol.',
    imagem_url: 'mardoarauto.jpg'
  },
  {
    id: 'mar_mercúrio',
    nome: 'Mar de Mercúrio',
    'nível_mínimo': 21,
    profissao_id: 'pescador',
    descricao: 'Águas densas, prateadas e pesadas como metal líquido, a superfície é brilha com um reflexo metálico cegante. As criaturas que habitam essa densidade possuem força bruta, exigindo técnicas lendárias para não ser puxado para dentro do metal.',
    imagem_url: 'marmercurio.jpg'
  },
  {
    id: 'margens_rio_prata',
    nome: 'As Margens do Rio de Prata',
    'nível_mínimo': 8,
    profissao_id: 'joalheiro',
    descricao: 'Um local de beleza estonteante onde a areia parece brilhar com um pó fino e metálico. Pequenos veios de prata nativa afloram nas rochas da margem, e o joalheiro pode encontrar pedras preciosas de dureza média, presas em fendas úmidas e brilhantes.',
    imagem_url: 'margemrioprata.jpg'
  },
  {
    id: 'mercado_negro_tharyn',
    nome: 'Mercado Negro de Tharyn',
    'nível_mínimo': 11,
    profissao_id: 'mercenario',
    descricao: 'Um bazar escondido que funciona sob o silêncio da noite, onde itens proibidos pela deusa do equilíbrio são vendidos sob os panos. Entre tendas de seda e lanternas foscas, é possível encontrar qualquer coisa, se você tiver o ouro certo e as conexões certas.',
    imagem_url: 'mercadonegrot.jpg'
  },
  {
    id: 'mina_eco',
    nome: 'A Mina do Eco',
    'nível_mínimo': 5,
    profissao_id: 'minerador',
    descricao: 'Uma antiga escavação que se aprofunda em veios de pedra mais rígida, o ar é fresco e o som das ferramentas de outros mineiros parece vir de todas as direções devido à acústica única das câmaras. Aqui, há novos depósitos de minérios para aqueles que tem sorte, porem exige um pouco mais de força e técnica.',
    imagem_url: 'minaeco.jpg'
  },
  {
    id: 'mina_joia_estelar',
    nome: 'A Mina da Jóia Estrelar',
    'nível_mínimo': 15,
    profissao_id: 'minerador',
    descricao: 'Uma escavação que atingiu um geodo colossal nas profundezas da terra, as paredes são cobertas por cristais que emitem uma luz suave, a extração aqui exige precisão cirúrgica para não fragmentar as gemas raras.',
    imagem_url: 'minajoiaestelar.jpg'
  },
  {
    id: 'minas_ignis',
    nome: 'Minas de Ignis',
    'nível_mínimo': 15,
    profissao_id: 'mercenario',
    descricao: 'Um complexo industrial onde o calor é sufocante, mercenários aqui são usados para suprimir rebeliões ou proteger remessas de minérios raros. O ambiente é hostil, barulhento e iluminado pelo brilho constante do metal fundido.',
    imagem_url: 'minasignis.jpg'
  },
  {
    id: 'montanha_lagrimas_tharyn',
    nome: 'Montanha Lágrima de Tharyn',
    'nível_mínimo': 17,
    profissao_id: 'minerador',
    descricao: 'O ponto mais alto e sagrado, onde a rocha é branca como mármore e as veias de minério brilham com um azul celestial. Dizem que o metal extraído aqui é abençoado pela deusa do equilíbrio, sendo leve como o ar e resistente como o diamante, considerado por muitos como um local sagrado, apenas um número limitado de pessoas podem adentrar essa montanha.',
    imagem_url: 'montanhatharyn.jpg'
  },
  {
    id: 'montanha_solitaria',
    nome: 'A Montanha Solitária',
    'nível_mínimo': 13,
    profissao_id: 'minerador',
    descricao: 'Um pico imponente cujas raízes de pedra guardam os metais mais nobres,é o lugar de onde saem o aço de alta qualidade e pedras preciosas brutas vindas de tuneis profundos, protegidos por séculos de isolamento.',
    imagem_url: 'montanhasolitaria.jpg'
  },
  {
    id: 'nascente_espiritos',
    nome: 'A Nascente dos Espíritos',
    'nível_mínimo': 13,
    profissao_id: 'joalheiro',
    descricao: 'Onde a água brota diretamente da rocha em uma gruta mística. As águas são ricas em minerais mágicos, e as gemas encontradas aqui possuem uma luminescência própria, os cristais vibram suavemente e pedras parecem conter fragmentos de luz espiritual em seu interior.',
    imagem_url: 'nascentedosespiritos.jpg'
  },
  {
    id: 'oceano_tharyn',
    nome: 'Oceano de Tharyn',
    'nível_mínimo': 11,
    profissao_id: 'pescador',
    descricao: 'Um vasto espelho d’água em perfeito equilíbrio, as ondas são rítmicas e a superfície é quase mística, sob a benção da deusa, as correntes são harmoniosas, permitindo a captura de espécies raras que só aparecem em águas puras. É um local de meditação tanto quanto de ofício.',
    imagem_url: 'oceanotharyn.jpg'
  },
  {
    id: 'olho_infinito',
    nome: 'Olho do Infinito',
    'nível_mínimo': 29,
    profissao_id: 'pescador',
    descricao: 'Uma superfície infinita e perfeitamente imóvel que reflete cada estrela, cada plano e cada pensamento já tido. Não há ondas, apenas a profundidade de um cosmos que olha de volta para você, o maior desafio é não se perder na imensidão do que se está vendo.',
    imagem_url: 'olhodoinfinito.jpg'
  },
  {
    id: 'passagem_elgomir',
    nome: 'Passagem de Elgomir',
    'nível_mínimo': 15,
    profissao_id: 'alquimista',
    descricao: 'Um monumento natural de pedra e história, as paredes altíssimas do desfiladeiro exibem estratos rochosos milenares e inscrições deixadas por caravanas de outrora. A acústica do lugar é perfeita, permitindo que exploradores ouçam o vento sussurrando entre as fendas como se as montanhas estivessem contando segredos.',
    imagem_url: 'passagemelgomir.jpg'
  },
  {
    id: 'passagem_elgomir_coz',
    nome: 'Passagem de Elgomir',
    'nível_mínimo': 15,
    profissao_id: 'cozinheiro',
    descricao: 'Um monumento natural de pedra e história, as paredes altíssimas do desfiladeiro exibem estratos rochosos milenares e inscrições deixadas por caravanas de outrora. A acústica do lugar é perfeita, permitindo que exploradores ouçam o vento sussurrando entre as fendas como se as montanhas estivessem contando segredos.',
    imagem_url: 'passagemelgomir.jpg'
  },
  {
    id: 'passo_dragao',
    nome: 'Passo do Dragão',
    'nível_mínimo': 17,
    profissao_id: 'cozinheiro',
    descricao: 'Um cenário imponente de força elemental, rios de lava correm lentamente como veias da terra e o brilho alaranjado substitui o sol. É um local de beleza brutal e geométrica, onde o calor extremo forja cristais de fogo e testa a resistência física e espiritual de quem ousa atravessar seus picos fumegantes.',
    imagem_url: 'passodragao.jpg'
  },
  {
    id: 'porto_desalmados',
    nome: 'Porto dos Desalmados',
    'nível_mínimo': 5,
    profissao_id: 'mercenario',
    descricao: 'Um cais decadente onde navios sem bandeira atracam sob o nevoeiro, o cheiro de peixe podre mistura-se ao de pólvora. É um centro de contrabando onde marinheiros brutos e mercenários negociam cargas roubadas em tavernas barulhentas.',
    imagem_url: 'portodesalmados.jpg'
  },
  {
    id: 'porto_mordekai',
    nome: 'Porto Mordekai',
    'nível_mínimo': 27,
    profissao_id: 'mercenario',
    descricao: 'Um porto agora conhecido por seu alto indíce de contrabando de mercadorias, seja com vida ou não. É o centro do comércio do submundo, onde pode ser encontrado ou encomendado o que você quiser pelo preço certo.',
    imagem_url: 'portoMordekai.jpg'
  },
  {
    id: 'queda_celestiais',
    nome: 'Queda Celestiais',
    'nível_mínimo': 23,
    profissao_id: 'pescador',
    descricao: 'Um local formado por quedas d’água majestosas que desaguam em uma bacia de águas cristalinas, e sob o som suave das cascatas o fundo de pedras é visível atrvés da água pura.',
    imagem_url: 'quedacelestiais.png'
  },
  {
    id: 'reuniao_mafiosa',
    nome: 'Reunião Mafiosa',
    'nível_mínimo': 9,
    profissao_id: 'mercenario',
    descricao: 'Uma mansão isolada ou um porão luxuoso, onde líderes do submundo traçam planos. O ambiente é tenso, com guardas de elite em cada porta e fumaça de charutos no ar, aqui, a discrição é a ferramenta mais valiosa do mercenário.',
    imagem_url: 'reuniaomafiosa.png'
  },
  {
    id: 'riacho_porta_molin',
    nome: 'Riacho Porta-Molin',
    'nível_mínimo': 1,
    profissao_id: 'pescador',
    descricao: 'Um curso d’água raso e cantarolante que serpenteia por pastos abertos, as águas são tão transparentes que é possível contar os seixos no fundo. É o lugar perfeito para iniciantes, onde peixes pequenos e ágeis brilham sob o sol, exigindo apenas paciência e uma linha simples.',
    imagem_url: 'riachoportamolin.jpg'
  },
  {
    id: 'riacho_seixo_claro',
    nome: 'O Riacho dos Seixos Claros',
    'nível_mínimo': 1,
    profissao_id: 'joalheiro',
    descricao: 'Um leito de águas rasas onde o sol reflete em pedras polidas pela correnteza. É o local ideal para o joalheiro iniciante encontrar pedras simples e ornamentais escondidas entre o cascalho comum. A transparência da água facilita a busca por gemas brutas que ainda esperam pelo primeiro polimento.',
    imagem_url: 'riachoseixos.png'
  },
  {
    id: 'rio_lava_almas',
    nome: 'Rio do Lava-Almas',
    'nível_mínimo': 5,
    profissao_id: 'pescador',
    descricao: 'Um rio de águas cinzentas e calmas, conhecido por sua profundidade enganosa, o nome vem da sensação de paz que o som da correnteza traz. Peixes de escamas foscas nadam nas partes mais fundas, onde é necessário aprender a sentir a vibração da linha em vez de apenas observar o movimento.',
    imagem_url: 'riolavaalmas.jpg'
  },
  {
    id: 'ruinas_khar_tesh',
    nome: 'Ruínas de Khar-Tesh',
    'nível_mínimo': 8,
    profissao_id: 'escriba',
    descricao: 'O que restou de uma grande cidade estado, onde as paredes ainda exibem inscrições em baixo-relevo e estelas de pedra desgastadas. O escriba atua como um arqueólogo linguístico, decifrando glifos em paredes desmoronadas e recuperando fragmentos de textos protegidos pela poeira dos séculos.',
    imagem_url: 'ruinaskhartesh.jpg'
  },
  {
    id: 'sitio_modrik_coz',
    nome: 'Sítio do Modrik',
    'nível_mínimo': 13,
    profissao_id: 'cozinheiro',
    descricao: 'Um sítio isolado cercado por plantas raras e incomuns, onde existem vastos jardins experimentais que as plantas brilham com luz própria durante a noite. Frascos de vidro pendurados nos galhos tilintam suavemente, criando uma melodia mística que acompanha o processo de secagem de raízes raras.',
    imagem_url: 'sitiomodrik.jpg'
  },
  {
    id: 'taverna_semlei',
    nome: 'Taverna Sem-Lei',
    'nível_mínimo': 21,
    profissao_id: 'mercenario',
    descricao: 'Uma estalagem lendária construída em um ponto especifico, não existem regras aqui, apenas o código dos mercenários. Gigantes, demônios e heróis dividem a mesma bebida enquanto esperam por contratos que podem mudar a sua realidade.',
    imagem_url: 'tavernasemlei.jpg'
  },
  {
    id: 'toca_dragao',
    nome: 'A Toca do Dragão',
    'nível_mínimo': 8,
    profissao_id: 'minerador',
    descricao: 'Não se engane pelo nome, o calor residual e as paredes vitrificadas indicam uma riqueza mineral forjada por altas temperaturas. O solo é rico em metais endurecidos, mineradores exploram as bordas das câmaras de pedra vulcânica em busca de diamante e veios de ouro que derreteram e se fundiram à rocha.',
    imagem_url: 'tocadragao.jpg'
  },
  {
    id: 'tundra_infame',
    nome: 'Tundra Infame',
    'nível_mínimo': 29,
    profissao_id: 'mercenario',
    descricao: 'O fim do mundo habitado, um deserto gelado onde a lei é inexistente e a própria história foi esquecida. O último refúgio para o mercenário que se tornou uma lenda, onde cada contrato assinado ecoa pela eternidade em um silêncio absoluto e mortal.',
    imagem_url: 'tundrainfame.jpg'
  },
  {
    id: 'tundra_permeante',
    nome: 'Tundra Permeante',
    'nível_mínimo': 8,
    profissao_id: 'alquimista',
    descricao: 'Uma paisagem cristalina de beleza estonteante e isolada, o gelo reflete o céu como um espelho azulado e o som dos passos quebra o silêncio absoluto da região. Embora o clima seja rigoroso, o local é rico em ingredientes raros preservados pelo frio, rachaduras no gelo revelam produndezas desconhecidas.',
    imagem_url: 'tundrapermeante.jpg'
  },
  {
    id: 'tundra_permeante_coz',
    nome: 'Tundra Permeante',
    'nível_mínimo': 8,
    profissao_id: 'cozinheiro',
    descricao: 'Uma paisagem cristalina de beleza estonteante e isolada, o gelo reflete o céu como um espelho azulado e o som dos passos quebra o silêncio absoluto da região. Embora o clima seja rigoroso, o local é rico em ingredientes raros preservados pelo frio, rachaduras no gelo revelam produndezas desconhecidas.',
    imagem_url: 'tundrapermeante.jpg'
  },
  {
    id: 'vale_passo_largo',
    nome: 'Vale do Passo-Largo',
    'nível_mínimo': 5,
    profissao_id: 'alquimista',
    descricao: 'Um horizonte aberto de colinas onduladas e riachos de águas cristalinas, a vegetação é um mosaico de cores, onde ervas comuns e flores silvestres brotam em todos os lugares. É o campo de treinamento perfeito para qualquer herborista, com trilhas suaves que facilitam a catalogação de espécimes sob a luz clara do dia.',
    imagem_url: 'valepassolargo.jpg'
  },
  {
    id: 'vale_passo_largo_pesca',
    nome: 'Vale do Passo-Largo',
    'nível_mínimo': 3,
    profissao_id: 'pescador',
    descricao: 'Um refúgio de águas serenas, onde riachos límpidos serpenteam por entre as colinas, formando pequenas lagoas de águas mansas. É o local ideal para quem busca dominar a vara e a linha, com margens acessíveis e correntes previsíveis que permitem ler o movimento da água sem pressa.',
    imagem_url: 'valepassolargo.jpg'
  },
  {
    id: 'vau_agua_turva',
    nome: 'O Vau da Água Turva',
    'nível_mínimo': 5,
    profissao_id: 'joalheiro',
    descricao: 'Neste ponto onde o rio se torna mais denso, o movimento constante da lama e da areia esconde minerais mais pesados, aqui é necessário paciência para peneirar o fundo, onde a pressão da água deposita granadas e pequenas pepitas de metais básicos, protegidos pela opacidade do rio.',
    imagem_url: 'vauaguaturva.jpg'
  },
  {
    id: 'vazio_aethel',
    nome: 'Vazio de Aethel',
    'nível_mínimo': 19,
    profissao_id: 'pescador',
    descricao: 'Um vasto oceano onde a água e o céu se fundem em uma névoa branca impenetrável, não se vê o horizonte ou as estrelas, o pescador flutua em um silêncio absoluto, onde o único som é o da própria respiração.',
    imagem_url: 'vaziodeaethel.jpg'
  },
  {
    id: 'vilarejo_come_sapo',
    nome: 'Vilarejo do Come-Sapo',
    'nível_mínimo': 7,
    profissao_id: 'mercenario',
    descricao: 'Um assentamento pantanoso construído sobre palafitas em águas paradas. O lugar é um refúgio para quem quer desaparecer, o ar é pesado, e os contratos aqui geralmente envolvem caças em terrenos traiçoeiros onde um passo falso é fatal.',
    imagem_url: 'vilarejocomesapo.jpg'
  },
  {
    id: 'vilarejo_marfim',
    nome: 'Vilarejo Marfim',
    'nível_mínimo': 13,
    profissao_id: 'mercenario',
    descricao: 'Um posto avançado elegante, mas corrupto, construído com marfim e mármore pálido. É um local de lavagem de dinheiro e contratos de alto nível para a aristocracia decadente que precisa de trabalhos sujos feitos com luvas de seda.',
    imagem_url: 'vilarejomarfim.png'
  }
];