import { Component, computed, signal } from '@angular/core';

type PortfolioCategory = 'Noivas' | 'Penteados' | 'Maquiagem' | 'Festas';

interface PortfolioItem {
  title: string;
  category: PortfolioCategory;
  image: string;
  alt: string;
}

@Component({ selector: 'app-portfolio-carousel', templateUrl: './portfolio-carousel.html' })
export class PortfolioCarouselComponent {
  readonly categories = ['Todos', 'Noivas', 'Penteados', 'Maquiagem', 'Festas'] as const;
  readonly activeCategory = signal<(typeof this.categories)[number]>('Todos');

  readonly items: PortfolioItem[] = [
    { title: 'Noiva com buquê branco', category: 'Noivas', image: 'assets/images/portfolio/noiva-buque-flores-brancas.webp', alt: 'Noiva sorrindo com vestido de cetim, véu e buquê de flores brancas' },
    { title: 'Noiva com coroa de flores', category: 'Noivas', image: 'assets/images/portfolio/noiva-coroa-flores.webp', alt: 'Noiva com ondas soltas, coroa de flores e maquiagem iluminada junto à janela' },
    { title: 'Noiva com tiara e renda', category: 'Noivas', image: 'assets/images/portfolio/noiva-tiara-renda.webp', alt: 'Noiva de perfil com tiara, coque e vestido de renda junto à janela' },
    { title: 'Coque baixo elegante', category: 'Penteados', image: 'assets/images/portfolio/coque-baixo-elegante.webp', alt: 'Detalhe de coque baixo com mechas cruzadas em cabelo castanho' },
    { title: 'Noiva com tulipas', category: 'Noivas', image: 'assets/images/portfolio/noiva-tulipas.webp', alt: 'Noiva com véu de renda, brincos de pérolas e buquê de tulipas brancas' },
    { title: 'Maquiagem iluminada', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-iluminada-cachos.webp', alt: 'Maquiagem iluminada com olhos esfumados e penteado de cachos presos' },
    { title: 'Noiva com buquê colorido', category: 'Noivas', image: 'assets/images/portfolio/noiva-buque-colorido.webp', alt: 'Noiva de coque elegante, vestido de renda e buquê colorido' },
    { title: 'Cachos para o grande dia', category: 'Noivas', image: 'assets/images/portfolio/noiva-cachos-naturais.webp', alt: 'Noiva sorrindo enquanto coloca o brinco, com cachos definidos no penteado' },
    { title: 'Noiva e o véu', category: 'Noivas', image: 'assets/images/portfolio/noiva-cortina.webp', alt: 'Noiva de vestido de renda e véu sorrindo atrás de uma cortina' },
    { title: 'Beleza em celebração', category: 'Noivas', image: 'assets/images/portfolio/producao-celebracao.webp', alt: 'Duas mulheres com maquiagem e penteados de festa, vestidas com robes rosados' },
    { title: 'Noiva à janela', category: 'Noivas', image: 'assets/images/portfolio/noiva-janela.webp', alt: 'Noiva de costas em vestido de saia ampla olhando pela janela' },
    { title: 'Maquiagem clássica', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-classica.webp', alt: 'Retrato com olhos esfumados, delineado e batom vinho' },
    { title: 'Ondas com véu', category: 'Noivas', image: 'assets/images/portfolio/noiva-ondas-veu.webp', alt: 'Noiva de perfil com ondas, véu e vestido com ombros de pérolas' },
    { title: 'Coque com flores e pérolas', category: 'Penteados', image: 'assets/images/portfolio/coque-floral.webp', alt: 'Penteado preso visto de lado com flores claras, pérolas e detalhes dourados' },
    { title: 'Noiva com lírios', category: 'Noivas', image: 'assets/images/portfolio/noiva-lirios.webp', alt: 'Noiva de vestido com ombros à mostra e buquê de lírios rosados' },
    { title: 'Ondas com acessório', category: 'Penteados', image: 'assets/images/portfolio/ondas-com-acessorio.webp', alt: 'Ondas longas em cabelo castanho com presilha de pérolas e brilho' },
    { title: 'Véu longo', category: 'Noivas', image: 'assets/images/portfolio/noiva-veu-longo.webp', alt: 'Noiva de costas com coque e véu longo em um quarto iluminado' },
    { title: 'Noiva com coque e buquê', category: 'Noivas', image: 'assets/images/portfolio/noiva-coque-buque.webp', alt: 'Noiva com coque alto, véu e buquê de flores brancas' },
    { title: 'Noiva ao ar livre', category: 'Noivas', image: 'assets/images/portfolio/noiva-ar-livre.webp', alt: 'Noiva de perfil com cabelo preso e maquiagem delicada ao ar livre' },
    { title: 'Noiva com tiara', category: 'Noivas', image: 'assets/images/portfolio/noiva-tiara.webp', alt: 'Noiva de vestido branco ajustando o brinco, com tiara e coque' },
    { title: 'Ondas soltas para noiva', category: 'Noivas', image: 'assets/images/portfolio/noiva-ondas-renda.webp', alt: 'Noiva de costas com ondas longas semipresas e vestido de renda' },
    { title: 'Noiva em preto e branco', category: 'Noivas', image: 'assets/images/portfolio/noiva-preto-branco.webp', alt: 'Retrato em preto e branco de noiva com tiara e vestido de renda' },
    { title: 'Preparação da noiva', category: 'Noivas', image: 'assets/images/portfolio/noiva-espelho.webp', alt: 'Noiva de robe branco olhando o espelho durante a preparação' },
    { title: 'Sorriso radiante', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-sorriso-tranca.webp', alt: 'Mulher sorrindo com maquiagem rosada e penteado com tranças' },
    { title: 'Cachos e olhar marcante', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-cachos-longos.webp', alt: 'Retrato com cachos longos definidos e maquiagem iluminada' },
    { title: 'Brilho natural', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-brilho-natural.webp', alt: 'Mulher de perfil com coque de cachos e maquiagem iluminada' },
    { title: 'Coque alto e olhos esfumados', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-coque-alto.webp', alt: 'Retrato de perfil com coque alto e olhos esfumados' },
    { title: 'Ondas e maquiagem natural', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-ondas-rosa.webp', alt: 'Mulher sorrindo com ondas laterais e maquiagem natural de robe rosa' },
    { title: 'Perfil com coque baixo', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-perfil-coque.webp', alt: 'Perfil com coque baixo liso, maquiagem elegante e brinco dourado' },
    { title: 'Ondas laterais', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-ondas-verde.webp', alt: 'Mulher com ondas laterais e maquiagem suave, vestido verde' },
    { title: 'Maquiagem delicada', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-delicada.webp', alt: 'Mulher olhando para baixo com coque e maquiagem delicada' },
    { title: 'Maquiagem suave', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-suave.webp', alt: 'Retrato de perfil com cabelo preso e maquiagem suave' },
    { title: 'Batom vermelho', category: 'Maquiagem', image: 'assets/images/portfolio/maquiagem-batom-vermelho.webp', alt: 'Mulher sorrindo com batom vermelho, cachos suaves e maquiagem iluminada' },
    { title: 'Coque baixo com ondas', category: 'Penteados', image: 'assets/images/portfolio/coque-baixo-ondas.webp', alt: 'Coque baixo texturizado com mechas douradas visto de lado' },
    { title: 'Coque baixo clássico', category: 'Penteados', image: 'assets/images/portfolio/coque-baixo-classico.webp', alt: 'Coque baixo liso e brilhante em cabelo loiro' },
    { title: 'Meio preso com mechas', category: 'Penteados', image: 'assets/images/portfolio/meio-preso-mechas.webp', alt: 'Cabelo meio preso com ondas longas e mechas douradas' },
    { title: 'Coque alto de cachos', category: 'Penteados', image: 'assets/images/portfolio/coque-cachos-alto.webp', alt: 'Coque alto de cachos com mulher de costas e vestido lilás' },
    { title: 'Ondas loiras', category: 'Penteados', image: 'assets/images/portfolio/meio-preso-ondas-loiras.webp', alt: 'Meio preso com ondas largas em cabelo loiro' },
    { title: 'Ondas clássicas', category: 'Penteados', image: 'assets/images/portfolio/ondas-classicas.webp', alt: 'Cabelo preto com ondas clássicas e topete elegante' },
    { title: 'Coque trançado', category: 'Penteados', image: 'assets/images/portfolio/coque-trancado.webp', alt: 'Coque baixo trançado em cabelo castanho' },
    { title: 'Coque alto texturizado', category: 'Penteados', image: 'assets/images/portfolio/coque-alto-texturizado.webp', alt: 'Coque alto texturizado com mechas e fios soltos' },
    { title: 'Meio preso com trança', category: 'Penteados', image: 'assets/images/portfolio/meio-preso-tranca.webp', alt: 'Meio preso com trança e ondas longas com mechas loiras' },
    { title: 'Coque ruivo', category: 'Penteados', image: 'assets/images/portfolio/coque-ruivo.webp', alt: 'Coque baixo texturizado em cabelo ruivo' },
    { title: 'Cachos com acessório floral', category: 'Penteados', image: 'assets/images/portfolio/cachos-acessorio-floral.webp', alt: 'Cachos longos e volumosos com acessório floral rosado' },
    { title: 'Coque baixo dourado', category: 'Penteados', image: 'assets/images/portfolio/coque-baixo-dourado.webp', alt: 'Coque baixo com mechas douradas e franja lateral' },
    { title: 'Coque baixo com mechas', category: 'Penteados', image: 'assets/images/portfolio/coque-baixo-mechas.webp', alt: 'Coque baixo lateral em cabelo com mechas acinzentadas' },
    { title: 'Ondas com trança', category: 'Penteados', image: 'assets/images/portfolio/ondas-tranca.webp', alt: 'Ondas longas com trança lateral e mechas' },
    { title: 'Meio preso com luzes', category: 'Penteados', image: 'assets/images/portfolio/meio-preso-luzes.webp', alt: 'Cabelo meio preso com ondas longas e luzes douradas' },
    { title: 'Trança invertida', category: 'Penteados', image: 'assets/images/portfolio/tranca-invertida.webp', alt: 'Trança invertida com ondas longas em tom acobreado' },
    { title: 'Cachos definidos', category: 'Penteados', image: 'assets/images/portfolio/cachos-definidos.webp', alt: 'Cachos longos definidos presos de lado, vestido vermelho' },
    { title: 'Coque com flor e pérolas', category: 'Penteados', image: 'assets/images/portfolio/coque-flor-perolas.webp', alt: 'Coque baixo com flor branca e pérolas' },
    { title: 'Coque de cachos com brilho', category: 'Penteados', image: 'assets/images/portfolio/coque-cachos-brilho.webp', alt: 'Coque de cachos com acessório de pedrarias visto de costas' },
    { title: 'Rabo de cavalo trançado', category: 'Penteados', image: 'assets/images/portfolio/rabo-trancado.webp', alt: 'Rabo de cavalo ruivo com trança na parte alta' },
    { title: 'Rabo de cavalo ruivo', category: 'Penteados', image: 'assets/images/portfolio/rabo-ruivo.webp', alt: 'Rabo de cavalo alto e brilhante em tom ruivo' },
    { title: 'Coque baixo liso', category: 'Penteados', image: 'assets/images/portfolio/coque-baixo-liso.webp', alt: 'Coque baixo liso e dourado visto de costas' },
    { title: 'Cachos longos', category: 'Penteados', image: 'assets/images/portfolio/cachos-meio-preso.webp', alt: 'Cachos longos e volumosos com meio preso' },
    { title: 'Vestido de festa', category: 'Festas', image: 'assets/images/portfolio/festa-vestido-azul.webp', alt: 'Mulher de costas com vestido de festa azul e ondas loiras' },
    { title: 'Madrinha em rosa', category: 'Festas', image: 'assets/images/portfolio/festa-madrinha-rosa.webp', alt: 'Madrinha sorrindo com vestido rosa e ondas soltas' },
    { title: 'Coque elegante', category: 'Festas', image: 'assets/images/portfolio/festa-coque-grisalho.webp', alt: 'Mulher de perfil com cabelo grisalho em coque e robe acetinado' },
    { title: 'Vestido vermelho', category: 'Festas', image: 'assets/images/portfolio/festa-vestido-vermelho.webp', alt: 'Mulher de costas com penteado semipreso volumoso e vestido vermelho' },
    { title: 'Convidada em coral', category: 'Festas', image: 'assets/images/portfolio/festa-vestido-coral.webp', alt: 'Mulher com cabelo liso preso e vestido coral' },
    { title: 'Coque alto para evento', category: 'Festas', image: 'assets/images/portfolio/festa-coque-alto.webp', alt: 'Mulher mais velha com coque alto e mecha lateral' },
    { title: 'Cachos para convidada', category: 'Festas', image: 'assets/images/portfolio/festa-cachos-azul.webp', alt: 'Coque de cachos em convidada com vestido azul' },
    { title: 'Coque com mechas', category: 'Festas', image: 'assets/images/portfolio/festa-coque-loiro.webp', alt: 'Coque com mechas loiras visto de costas, blusa rosa' },
  ];

  private readonly pageSize = 12;
  readonly visibleCount = signal(this.pageSize);

  readonly filteredItems = computed(() =>
    this.activeCategory() === 'Todos'
      ? this.items
      : this.items.filter((item) => item.category === this.activeCategory()),
  );

  readonly shownItems = computed(() => this.filteredItems().slice(0, this.visibleCount()));

  selectCategory(category: (typeof this.categories)[number]): void {
    this.activeCategory.set(category);
    this.visibleCount.set(this.pageSize);
  }

  showMore(): void {
    this.visibleCount.update((count) => count + this.pageSize);
  }
}
