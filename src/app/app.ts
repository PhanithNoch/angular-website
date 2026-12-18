import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrencyPipe, NgClass } from '@angular/common';
import { Menu } from './models/menu.model';
import { Navbar } from './navbar/navbar';
@Component({
  imports: [RouterOutlet, CurrencyPipe,Navbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
    protected lstMenus = signal<Menu[]>([
    {id: 1, name: 'Home', link: '/', active: true},
    {id: 2, name: 'About', link: '/about', active: false},
    {id: 3, name: 'Contact', link: '/contact', active: false},
  ])
  
  
}
