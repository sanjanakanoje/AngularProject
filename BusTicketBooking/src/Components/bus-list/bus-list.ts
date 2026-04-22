// import { Component, Input } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Booking } from '../booking/booking';

// @Component({
//   selector: 'app-bus-list',
//   standalone: true,
//   imports: [CommonModule, Booking], // ✅ IMPORTANT
//   templateUrl: './bus-list.html'
// })
// export class BusList {
//   @Input() buses: any[] = [];
// }



import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Booking } from '../booking/booking';

@Component({
  selector: 'app-bus-list',
  standalone: true,
  imports: [CommonModule, Booking],
  templateUrl: './bus-list.html'
})
export class BusList {
  @Input() buses: any[] = [];
}