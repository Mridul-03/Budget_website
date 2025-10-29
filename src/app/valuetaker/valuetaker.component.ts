import { Component, EventEmitter, Input, Output} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Entry } from '../Entry';

@Component({
  selector: 'app-valuetaker',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './valuetaker.component.html',
  styleUrl: './valuetaker.component.css'
})
export class ValuetakerComponent {

  @Output() EntryGiven : EventEmitter<Entry> = new EventEmitter();

  amount : number;
  title : string;

 onSubmit()
 {
    // alert("hello");
    const entry : Entry = {
    amount : this.amount,
    title : this.title,
    active : true
    
   }

   console.log(entry);

   this.EntryGiven.emit(entry);
   this.title = "";
   this.amount = null;

 }

}
