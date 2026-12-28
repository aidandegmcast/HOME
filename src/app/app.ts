import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageFooter } from './page-footer/page-footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PageFooter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  pageTitle: string = 'Product Management System';
  welcomeMessage: string = "Manage your products in one place.";
}
