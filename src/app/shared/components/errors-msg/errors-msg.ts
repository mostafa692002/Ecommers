import { Component, Input, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'errors-msg',
  imports: [],
  templateUrl: './errors-msg.html',
  styleUrl: './errors-msg.scss'
})
export class ErrorsMsg {
@Input() control!: AbstractControl |null
}
