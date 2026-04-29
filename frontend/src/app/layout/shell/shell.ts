import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header';
import { FooterComponent } from '../footer/footer';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <div class="app-shell">

      <app-header></app-header>

      <main class="content">
        <router-outlet></router-outlet>
      </main>

      <app-footer></app-footer>

    </div>
  `,
  styleUrl: './shell.css', 
})
export class ShellComponent {}
