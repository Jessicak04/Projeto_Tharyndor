
export interface Profissao {
  id: string;
  nome: string;
  descricao: string;
}

export const profissoes: Profissao[] = [
  {
    id: 'alquimista',
    nome: 'Alquimista',
    descricao: `O alquimista é um mestre de poções que tira o melhor proveito da alquimia e herbalismo.
Com o alquimista você pode criar poções, feitiços e amuletos.`
  },
  {
    id: 'cozinheiro',
    nome: 'Cozinheiro',
    descricao: `Por preparar comidas e bebidas que conferem efeitos durante as missões, o Cozinheiro é uma profissão comum muito útil para aventureiros. Ao aprender, você também ganha a subprofissão de Cervejeiro.
Como Cozinheiro você pode produzir qualquer tipo de comida e bebida, em diferentes graus de raridade, que concedem efeitos especiais durante as missões.`
  },
  {
    id: 'escriba',
    nome: 'Escriba',
    descricao: `Por produzir scrolls, pergaminhos mágicos e artefatos mais poderosos que profissões comuns, a profissão de Escriba é uma profissão especializada.
Como Escriba você pode ir em expedições de Estudo, coletar pergaminhos, tintas e penas.
Como Escriba, você pode escolher uma especialização: Arcanista ou Cartógrafo.`
  },
  {
    id: 'joalheiro',
    nome: 'Joalheiro',
    descricao: `Por produzir jóias e artefatos mais poderosos que as outras, a profissão de Joalheiro é uma profissão especializada.
Como Joalheiro você pode ir em expedições de Garimpo, coletar jóias preciosas e cristais, craftar anéis, colares e pingentes.`
  },
  {
    id: 'mercenario',
    nome: 'Mercenário',
    descricao: `Mercenario foi uma profissão idealizada para aqueles que topam qualquer coisa por dinheiro.
Como Mercenário, você pode seguir rastros de guildas e gangues de bandidos, podendo enfrentar chefões.`
  },
  {
    id: 'mestreoficio',
    nome: 'Mestre de Ofício',
    descricao: `Por reunir os conhecimentos de diversas áreas artesanais, o Mestre de Ofício é a junção das profissões de Ferreiro, Funileiro, Pedreiro, Vidreiro e Sapateiro.
Como Mestre de Ofício você pode trabalhar com metal, pedra, vidro e couro, craftando armaduras, espadas, armas, botas e outros itens.`
  },
  {
    id: 'minerador',
    nome: 'Minerador',
    descricao: `A profissão de Minerador é uma profissão comum, nela você explora e coleta minérios.
Como Minerador, você partirá em expedições para cavernas e montanhas em busca de minérios, cristais e joias raras. Essa profissão possui metalúrgico como subprofissão, e é capaz de produzir lingotes dos metais.`
  },
  {
    id: 'oficial_artesao',
    nome: 'Oficial Artesão',
    descricao: `Por reunir conhecimentos de diversas áreas artesanais, o Oficial Artesão é a junção das profissões de Carpinteiro, Coureiro, Entalhador, Oleiro e Tecelão. Trata-se de uma profissão comum, muito versátil para produção de itens especializados.
Como Oficial Artesão você pode produzir equipamentos especiais de couro, itens de carpintaria, peças entalhadas, cerâmica e tecidos.`
  },
  {
    id: 'pescador',
    nome: 'Pescador',
    descricao: `A profissão de Pescador serve como um hobby para aqueles que desejam se aventurar nas águas.
Como Pescador, você pode ir em expedições de pesca, levar sua vara e iscas, e pescar. Você ficará fora da cidade coletando peixes e itens.`
  }
];