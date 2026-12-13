import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
// Componentes de layout e card
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, 
  IonButtons, IonGrid, IonRow, IonCol, IonCard, 
  IonCardHeader, IonCardTitle, IonCardContent, IonBadge,
  IonImg, IonCardSubtitle, IonRouterLink
} from '@ionic/angular';

@Component({
  selector: 'app-prof-alternativa',
  templateUrl: './prof-alternativa.page.html',
  styleUrls: ['./prof-alternativa.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, 
    FormsModule, IonButtons, IonBackButton, IonGrid, IonRow, 
    IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonCardSubtitle, RouterLink
  ]
})
export class ProfAlternativaPage implements OnInit {
  abaSelecionada: string = 'expedicoes'; 

  constructor() { }
  ngOnInit() { }
}