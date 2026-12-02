import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-services-section', imports: [RouterLink], templateUrl: './services-section.html' })
export class ServicesSectionComponent {
  readonly services = [
    ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9c0-4 3-6 7-6s7 2 7 6', 'Atendimento Personalizado', 'Escutamos você para criar o visual que tem a sua cara.'],
    ['M9 21v-7h6v7M10 14V9l2-6 2 6v5M9 17h6', 'Maquiagem Profissional', 'Produtos premium e técnicas de alta durabilidade.'],
    ['M12 3C8 3 6 6 6 9c0 2 1 3 1 5s-1 3-1 5M12 3c4 0 6 3 6 6 0 2-1 3-1 5s1 3 1 5M9 9c1 2 5 2 6 0', 'Penteados Sofisticados', 'Do clássico ao contemporâneo, cada detalhe é pensado.'],
    ['M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM9 6l3-3 3 3-3 3Z', 'Noivas', 'Beleza que transborda amor em um dos dias mais especiais.'],
    ['M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z', 'Madrinhas', 'Harmonia e leveza em todos os ângulos.'],
    ['M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18', 'Eventos', 'Formaturas, festas, ensaios e momentos especiais.'],
    ['M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 3c2 0 3 2 0 6-3-4-2-6 0-6ZM12 21c-2 0-3-2 0-6 3 4 2 6 0 6ZM3 12c0-2 2-3 6 0-4 3-6 2-6 0ZM21 12c0 2-2 3-6 0 4-3 6-2 6 0Z', 'Equipe para Grandes Grupos', 'Excelência com atendimentos coordenados e ágeis.'],
    ['M4 11 12 4l8 7v9H4ZM9 20v-6h6v6', 'Atendimento VIP em Domicílio', 'Conforto, comodidade e tranquilidade onde você merece.'],
  ];
}
