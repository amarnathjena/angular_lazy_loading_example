import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Example } from './example/example';

export const routes: Routes = [
	{ path:"", component: Home},
	{ path:"user", loadComponent: () => import('./user/user').then(m => m.User)},
	{ path:"example", component: Example},
];
