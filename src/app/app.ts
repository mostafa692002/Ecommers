import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
// Removed duplicate import of RouterOutlet
import { FlowbiteService } from './core/services/flowbite';


import { RouterOutlet } from '@angular/router';
import { NgxSpinnerService, NgxSpinnerComponent } from 'ngx-spinner';






@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
   constructor(private flowbiteService: FlowbiteService,private spinner: NgxSpinnerService) {}


 


 
  }

 







 