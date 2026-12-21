import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { Menu } from '../../models/menu.model';

@Component({
  imports: [RouterOutlet, Navbar],
  selector: 'app-public-layout',
  styleUrl: './public-layout.css',
  templateUrl: './public-layout.html',
})
export class PublicLayout {
      protected lstMenus = signal<Menu[]>([
    {id: 1, name: 'Home', link: '/', active: true},
    {id: 2, name: 'About', link: '/about', active: false},
    {id: 3, name: 'Contact', link: '/contact', active: false},
  ])
}
