
import { Injectable } from '@angular/core';

import { expedicoes } from '../tabelas/expedicoes';
import { itensExpd } from '../tabelas/itens-expd';
import { itensFabricacao } from '../tabelas/itens-fabricacao';
import { drops } from '../tabelas/drops';
import { receitas } from '../tabelas/receitas';
import { receitaIngredientes } from '../tabelas/receita-ingredientes';

@Injectable({
  providedIn: 'root'
})
export class DadosService {

  // 1. Busca as expedições de uma profissão
  async getExpedicoesPorProfissao(profissaoId: string) {
    return expedicoes
      .filter(exp => exp.profissao_id === profissaoId)
      .sort((a, b) => a['nível_mínimo'] - b['nível_mínimo'])
      .map(exp => ({
        ...exp,
        drops: drops
          .filter(drop => drop.id_expedicao === exp.id)
          .map(drop => {
            const item = itensExpd.find(
              item => item.id === drop.id_item
            );

            return {
              raridade: drop.raridade,
              itens_expd: item ? { nome: item.nome } : null
            };
          })
      }));
  }

  // 2. Busca os drops de uma expedição
  async getDropsPorExpedicao(expId: string) {
    return drops
      .filter(drop => drop.id_expedicao === expId)
      .map(drop => {
        const item = itensExpd.find(
          item => item.id === drop.id_item
        );

        return {
          raridade: drop.raridade,
          itens_expd: item ? {
            nome: item.nome,
            descricao: item.descricao
          } : null
        };
      });
  }

  // 3. Busca as receitas de uma profissão
  async getReceitasPorProfissao(profId: string) {
    return receitas
      .filter(receita => receita.profissao_id === profId)
      .map(receita => {
        const itemFabricacao = itensFabricacao.find(
          item => item.id === receita.item_receita_id
        );

        const ingredientes = receitaIngredientes
          .filter(ingrediente => ingrediente.id_receita === receita.id)
          .map(ingrediente => {
            const item = itensExpd.find(
              item => item.id === ingrediente.item_id
            );

            return {
              quantidade: ingrediente.quantidade,
              itens_expd: item ? { nome: item.nome } : null
            };
          });

        return {
          id: receita.id,
          item_receita_id: receita.item_receita_id,
          itens_fabricacao: itemFabricacao ? {
            nome: itemFabricacao.nome
          } : null,
          receita_ingredientes: ingredientes
        };
      })
      .sort((a, b) =>
        (a.itens_fabricacao?.nome || '').localeCompare(
          b.itens_fabricacao?.nome || ''
        )
      );
  }

  // 4. Busca os itens encontrados nas expedições de uma profissão
  async getItensPorProfissao(profId: string) {
    const expedicoesProfissao = expedicoes.filter(
      exp => exp.profissao_id === profId
    );

    const mapaItens = new Map<number, {
      nome: string;
      descricao: string;
      ondeEncontrar: string[];
    }>();

    expedicoesProfissao.forEach(exp => {
      const dropsExpedicao = drops.filter(
        drop => drop.id_expedicao === exp.id
      );

      dropsExpedicao.forEach(drop => {
        const item = itensExpd.find(
          item => item.id === drop.id_item
        );

        if (!item) return;

        if (!mapaItens.has(item.id)) {
          mapaItens.set(item.id, {
            nome: item.nome,
            descricao: item.descricao,
            ondeEncontrar: [exp.nome]
          });
        } else {
          const itemExistente = mapaItens.get(item.id)!;

          if (!itemExistente.ondeEncontrar.includes(exp.nome)) {
            itemExistente.ondeEncontrar.push(exp.nome);
          }
        }
      });
    });

    return Array.from(mapaItens.values()).sort((a, b) =>
      a.nome.localeCompare(b.nome)
    );
  }
}