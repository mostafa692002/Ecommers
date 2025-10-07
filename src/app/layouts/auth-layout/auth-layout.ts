import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { NavBar } from "../../shared/components/navbar/navbar";
import { FlowbiteService } from '../../core/services/flowbite';





@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, NavBar],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.scss'
})
export class AuthLayout {
 
}
