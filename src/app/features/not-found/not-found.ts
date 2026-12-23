import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../shared/components/page-header';

@Component({
  selector: 'app-not-found',
  imports: [PageHeader, RouterLink],
  template: `
    <app-page-header
      heading="Esta estrada não leva a lugar nenhum"
      lead="A página que você procura não existe ou mudou de endereço."
    />
    <div class="wrap section"><a class="btn" routerLink="/">Voltar ao início</a></div>
  `,
})
export class NotFound {}
