import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  title = 'Trendy Dresses Collection';
  description = 'Discover the latest fashion at affordable prices.';
  offer = 'Flat 40% OFF on all dresses!';
}

