import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-example',
  imports: [],
  templateUrl: './example.html',
  styleUrl: './example.css',
})
export class Example {
	constructor(){
		console.log("Example loading...");
	}
}
