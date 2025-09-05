import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { PropertyCardComponent } from "./property/property-card/property-card.component";
import { PropertyListComponent } from './property/property-list/property-list.component';
import { NavBarComponent } from './nav-bar/nav-bar.component/nav-bar.component';

@Component({
  selector: 'app-root',
  imports: [PropertyCardComponent,  NavBarComponent, PropertyListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('property-listing-app');
}
