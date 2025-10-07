import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { NavBar } from "../../shared/components/navbar/navbar";
import { FlowbiteService } from '../../core/services/flowbite';





@Component({
  selector: 'app-user-layout',
  imports: [RouterOutlet, NavBar],
  templateUrl: './user-layout.html',
  styleUrl: './user-layout.scss'
})
export class UserLayout {
  

}
