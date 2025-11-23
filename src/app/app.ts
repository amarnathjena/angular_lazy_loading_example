import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterModule } from '@angular/router';

// RouterOutlet → let's show views of the respected component at <router-outlet></router-outlet>
// RouterModule → makes routerLink and other directives/services available.

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
	protected readonly title = signal('angular-lazy-loading-example');
	
	constructor(){
		console.log("App components...");
	}
}
