
// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { BusList } from '../bus-list/bus-list';

// @Component({
//   selector: 'app-bus-search',
//   standalone: true,
//   imports: [FormsModule, CommonModule, BusList],
//   templateUrl: './bus-search.html'
// })
// export class BusSearch {

//   buses = [
//     { id: 1, name: 'Express Bus', from: 'Pune', to: 'Mumbai', price: 500 },
//     { id: 2, name: 'Luxury Bus', from: 'Kolhapur', to: 'Pune', price: 700 },
//     { id: 3, name: 'City Bus', from: 'Pune', to: 'Kolhapur', price: 400 }
//   ];

//   showBuses = false;   // ✅ control display

//   showAvailableBuses() {
//     this.showBuses = true;
//   }
// }


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BusList } from '../bus-list/bus-list';

@Component({
  selector: 'app-bus-search',
  standalone: true,
  imports: [CommonModule, BusList],
  templateUrl: './bus-search.html'
})
export class BusSearch {

  buses = [
    { id: 1, name: 'Express Bus', from: 'Pune', to: 'Mumbai', price: 500 },
    { id: 2, name: 'Luxury Bus', from: 'Kolhapur', to: 'Pune', price: 700 },
    { id: 3, name: 'City Bus', from: 'Pune', to: 'Kolhapur', price: 400 }
  ];

  showBuses = false;

  showAvailableBuses() {
    this.showBuses = true;
  }
}