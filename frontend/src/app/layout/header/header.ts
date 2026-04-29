import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
  <header class="header">
    <div class="logo">Integration Project</div>

    <nav class="nav">
      <a routerLink="">Home</a>
      <a routerLink="/form">Form</a>
    </nav>
  </header>
`,

styleUrl: './header.css',
})

export class HeaderComponent {}
