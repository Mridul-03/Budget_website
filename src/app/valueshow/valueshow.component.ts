import { Component, Input , } from '@angular/core';
import { Entry } from '../Entry';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-valueshow',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './valueshow.component.html',
  styleUrl: './valueshow.component.css'
})
export class ValueshowComponent {

 @Input() entry : Entry;

  constructor()
  {

  }

  onClick()
  {
    
  }


}
