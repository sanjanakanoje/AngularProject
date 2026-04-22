import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BusSearch } from '../Components/bus-search/bus-search';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BusSearch],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('BusTicketBooking');
}
