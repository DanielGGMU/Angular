import { Component } from '@angular/core';
import { List } from './list/list';
import { Random } from './random/random';

@Component({
  imports: [Random, List],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly wiadomosc: string = 'Lorem ipsum dolor sit amet.';
}
