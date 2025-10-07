import { CartServices } from './../../../modules/users/Cart/services/cart-services';
import { AuthServices } from './../../../modules/auth/services/auth.services';
import { Component, Inject, inject, Input, input, PLATFORM_ID, OnInit } from '@angular/core';

import { RouterLink } from '@angular/router';
import { RouterLinkActive } from '@angular/router';
import { FlowbiteService } from '../../services/nav.service';
import { initFlowbite } from 'flowbite';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavBar {
  [x: string]: any; 
  @Input() authType:string=""
cartCounter:number=0
private readonly authServices=inject(AuthServices)
private readonly cartServices=inject(CartServices)

constructor(@Inject(PLATFORM_ID) private platformId: Object,private flowbiteService: FlowbiteService) {}



   ngAfterViewInit(): void {
    if (isPlatformBrowser(this['platformId'])) {
      setTimeout(() => {
        initFlowbite();
      }, 0);
    }
  }
  ngOnInit(): void {
  
  this.cartServices.cartCount.subscribe({
    next:(res)=>{
      this.cartCounter=res
    }
  })
  this.cartServices.getUserCart().subscribe({
    next:(res)=>{
      this.cartCounter=res.numOfCartItems
    }
  })
  }

  logout(){
    this.authServices.logout()
  }
}


