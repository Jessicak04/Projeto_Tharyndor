import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonList, IonListHeader, IonLabel, IonItem,
  IonIcon, IonBadge, IonButton
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  chevronDownCircle,
  chevronForwardCircle,
  chevronDownOutline,
  chevronForwardOutline,
  bagHandleOutline,
  flaskOutline,
  mapOutline
} from 'ionicons/icons';

// Serviço responsável por fornecer os dados armazenados localmente.
import { DadosService } from '../../../services/dados.service';

@Component({
  selector: 'app-prof-detalhe-a',
  templateUrl: './prof-detalhe-a.page.html',
  styleUrls: ['./prof-detalhe-a.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonContent,
    IonButtons, IonBackButton, IonList, IonLabel,
    IonItem, IonIcon, IonBadge
  ]
})
export class ProfDetalheAPage implements OnInit {

  // Identificador da profissão recebido pela URL.
  profId: string | null = '';

  // Listas que armazenam os dados exibidos na página.
  expedicoes: any[] = [];
  receitas: any[] = [];
  itensColetaveis: any[] = [];

  // Controlam a exibição das listas.
  exibirExpedicoes: boolean = false;
  exibirReceitas: boolean = false;
  exibirItens: boolean = false;

  // Armazenam os itens e receitas atualmente expandidos.
  itemExpandido: any = null;
  recExpandida: any = null;

  constructor(
    private route: ActivatedRoute,
    private dadosService: DadosService
  ) {
    // Registra os ícones utilizados no HTML da página.
    addIcons({
      bagHandleOutline,
      flaskOutline,
      mapOutline,
      chevronDownCircle,
      chevronForwardCircle,
      chevronDownOutline,
      chevronForwardOutline
    });
  }

  // Executa automaticamente quando a página é inicializada.
  // Obtém o ID da profissão pela URL e carrega seus dados.
  async ngOnInit() {
    this.profId = this.route.snapshot.paramMap.get('id');

    if (this.profId) {
      await this.carregarDados();
    }
  }

  // Busca as informações da profissão utilizando os dados locais.
  // Carrega expedições, receitas e itens coletáveis relacionados.
  async carregarDados() {
    if (!this.profId) return;

    // Limpa as listas antes de carregar os dados.
    this.expedicoes = [];
    this.receitas = [];
    this.itensColetaveis = [];

    // Carrega as expedições disponíveis para a profissão.
    this.expedicoes =
      await this.dadosService.getExpedicoesPorProfissao(this.profId);

    // Carrega as receitas que podem ser produzidas pela profissão.
    this.receitas =
      await this.dadosService.getReceitasPorProfissao(this.profId);

    // Carrega os itens coletáveis nas expedições da profissão.
    this.itensColetaveis =
      await this.dadosService.getItensPorProfissao(this.profId);
  }

  // Faz com que apenas um item de expedição fique aberto por vez.
  // Ao clicar em um item já expandido, ele será fechado.
  toggleDetalhe(item: any) {
    this.itemExpandido = this.itemExpandido === item ? null : item;
  }

  // Define uma cor para cada tipo de raridade.
  getRaridadeColor(raridade: string) {
    if (!raridade) return 'light';

    switch (raridade.toLowerCase()) {
      case 'comum':
        return 'medium';

      case 'incomum':
        return 'success';

      case 'raro':
        return 'primary';

      case 'lendário':
        return 'warning';

      case 'mítico':
        return 'secondary';

      default:
        return 'light';
    }
  }

  // Retorna o nível mínimo necessário para realizar uma expedição.
  getNivel(item: any) {
    return item['nível_mínimo'];
  }

  // Mostra ou esconde a lista de expedições.
  toggleListaExpedicoes() {
    this.exibirExpedicoes = !this.exibirExpedicoes;
  }

  // Mostra ou esconde a lista de receitas.
  toggleListaReceitas() {
    this.exibirReceitas = !this.exibirReceitas;
  }

  // Abre ou fecha os detalhes de uma receita específica.
  // Apenas uma receita pode ficar expandida por vez.
  toggleDetalheRec(rec: any) {
    this.recExpandida = this.recExpandida === rec ? null : rec;
  }

  // Mostra ou esconde a lista de itens coletáveis.
  toggleListaItens() {
    this.exibirItens = !this.exibirItens;
  }
}