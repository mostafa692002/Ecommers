import { AuthServices } from './../../services/auth.services';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorsMsg } from "../../../../shared/components/errors-msg/errors-msg";
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, ErrorsMsg],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  errorMsge:string="";

private readonly AuthServices=inject(AuthServices)
private readonly router=inject(Router)
private readonly fb=inject(FormBuilder)
    private readonly toastr=inject(ToastrService)


isLoading:boolean=false

  authForm = this.fb.group({
  name :['', [Validators.required,Validators.minLength(2),Validators.maxLength(20)]],
  email :['', [Validators.required,Validators.email]],
  password :['', [Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
  rePassword :['', [Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],

  },{validators:this.checkPasswordValidator})

  checkPasswordValidator(control:AbstractControl){
    if(control.get('password')?.value == control.get('rePassword')?.value){
      return null
    }else{
      return{
        mismatch: true
      }
    }
  }
  
  getValues(){
   if (this.authForm.valid) {
    this.isLoading=true;
    console.log(this.authForm.value);
    this.AuthServices.register(this.authForm.value).subscribe({
      next:(res)=>{
   
       
        if (res.message=='success') {
          this.router.navigate(['/login'])
    this.isLoading=false;
      this.toastr.success(res.message);


        }
      },
      error:(error)=>{
  
        this.errorMsge = error.error.message;
    this.isLoading=false;
        this.toastr.error(error.error.message)
      }
    })
    
   }else{
    this.authForm.markAllAsTouched()


   }
   
    
  }
}
