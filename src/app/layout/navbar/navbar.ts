import { Component, input } from '@angular/core';
import { Menu } from '../../models/menu.model';
import { CurrencyPipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
@Component({
  imports: [NgClass, RouterLink,ReactiveFormsModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  lstMenus  = input<Menu[]>();
 searchControl = new FormControl('');
 
 protected searchProduct(){
  const query = this.searchControl
 }

}
