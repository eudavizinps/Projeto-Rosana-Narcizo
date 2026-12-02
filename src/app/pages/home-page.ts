import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../components/hero/hero';
import { ServicesSectionComponent } from '../components/services-section/services-section';
import { ProcessSectionComponent } from '../components/process-section/process-section';
import { SocialProofComponent } from '../components/social-proof/social-proof';
import { FinalCtaComponent } from '../components/final-cta/final-cta';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, HeroComponent, ServicesSectionComponent, ProcessSectionComponent, SocialProofComponent, FinalCtaComponent],
  template: `
    <app-hero />
    <app-services-section />
    <app-process-section />
    <section class="section home-portfolio" aria-label="Prévia do portfólio">
      <div class="home-portfolio-copy">
        <span class="eyebrow">Portfólio</span>
        <h2>Beleza real,<br />momentos reais</h2>
        <p>Cada detalhe conta uma história única.</p>
        <a routerLink="/portfolio" class="button">Ver portfólio completo <span aria-hidden="true">→</span></a>
      </div>
      <div class="home-portfolio-strip" #strip>
        @for (photo of photos; track photo.src) {
          <img [src]="photo.src" [alt]="photo.alt" decoding="async" />
        }
      </div>
      <div class="strip-arrows">
        <button type="button" class="circle-btn" (click)="scroll(-1)" aria-label="Fotos anteriores">‹</button>
        <button type="button" class="circle-btn" (click)="scroll(1)" aria-label="Próximas fotos">›</button>
      </div>
    </section>
    <app-social-proof />
    <app-final-cta />
  `,
})
export class HomePageComponent {
  private readonly strip = viewChild<ElementRef<HTMLElement>>('strip');
  readonly photos = [
    { src: 'assets/images/portfolio/noiva-coroa-flores.webp', alt: 'Noiva com coroa de flores' },
    { src: 'assets/images/portfolio/coque-baixo-elegante.webp', alt: 'Coque baixo elegante' },
    { src: 'assets/images/portfolio/maquiagem-iluminada-cachos.webp', alt: 'Maquiagem iluminada com cachos' },
    { src: 'assets/images/portfolio/noiva-coque-buque.webp', alt: 'Noiva com coque e buquê' },
    { src: 'assets/images/portfolio/coque-floral.webp', alt: 'Coque com flores e pérolas' },
    { src: 'assets/images/portfolio/ondas-com-acessorio.webp', alt: 'Ondas com acessório' },
  ];

  scroll(direction: 1 | -1): void {
    const el = this.strip()?.nativeElement;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  }
}
