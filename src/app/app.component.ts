import { Component, NgModule } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ValuetakerComponent } from './valuetaker/valuetaker.component';
import { FormsModule, NgModel } from '@angular/forms';
import { Entry } from './Entry';
import { ValueshowComponent } from './valueshow/valueshow.component';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet , ValuetakerComponent , FormsModule , ValueshowComponent , CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
  INCOME : Entry[] = [];
  EXPENSES : Entry[] = []

   value = 0;

  constructor()
  {

  }
  
  inputValue(entry : Entry)
  {
     if(entry.amount > 0)
      {
        this.value = this.value + entry.amount; 
        this.INCOME.push(entry);
      }
      else{
        this.value = this.value + entry.amount;
        entry.active = false;
        entry.amount = -1*entry.amount;
        this.EXPENSES.push(entry);
      }
  }
   


}
