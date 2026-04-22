// import { Component, Input } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-booking',
//   standalone: true,
//   imports: [FormsModule, CommonModule],
//   templateUrl: './booking.html'
// })
// export class Booking {

//   @Input() bus: any;

//   showForm = false;
//   booked = false;

//   name = '';
//   seats = 1;

//   openForm() {
//     this.showForm = true;
//   }

//   bookTicket() {
//     this.booked = true;
//   }
// }




import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './booking.html'
})
export class Booking {

  @Input() bus: any;

  showForm = false;
  booked = false;

  name = '';
  email = '';
  address = '';
  seats = 1;

  totalPrice = 0;

  openForm() {
    this.showForm = true;
  }

  calculatePrice() {
    this.totalPrice = this.seats * this.bus.price;
  }

  bookTicket() {
    this.calculatePrice();
    this.booked = true;
  }
}