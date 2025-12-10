import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  template: `
    <div class="min-h-screen bg-gray-50">
      <header class="bg-white shadow-sm">
        <div class="container mx-auto px-8 py-6">
          <h1 class="text-3xl font-bold text-gray-800 mb-4">Angular Animation Playground</h1>
          <nav>
            <ul class="flex gap-6">
              <li>
                <a
                  routerLink="/motion"
                  routerLinkActive="text-blue-700 font-semibold"
                  class="text-blue-600 underline hover:text-blue-800 transition-colors"
                >
                  Motion.dev
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main class="container mx-auto px-8 py-8">
        <router-outlet />
      </main>
    </div>
  `,
})
export class App {}
