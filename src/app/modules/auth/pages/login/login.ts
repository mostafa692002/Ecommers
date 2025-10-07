import { Component, inject, OnInit } from '@angular/core';
import {FormGroup,FormControl,Validators,AbstractControl,ReactiveFormsModule,FormBuilder,} from '@angular/forms';
import { AuthServices } from '../../services/auth.services';
import { Router } from '@angular/router';
import { ErrorsMsg } from '../../../../shared/components/errors-msg/errors-msg';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, ErrorsMsg, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  errorMsge: string = '';
  authForm!: FormGroup;
  isLoading: boolean = false;
  isShowPassword: boolean = true;


  private readonly AuthServices = inject(AuthServices);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
    private readonly toastr=inject(ToastrService)
  
  
  formInit() {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),],],
    });
  }

  getValues() {
    if (this.authForm.valid) {
      this.isLoading = true;
      console.log(this.authForm.value);
      this.AuthServices.login(this.authForm.value).subscribe({
        next: (res) => {
          if (res.message == 'success') {
            this.AuthServices.saveToken(res.token)
            this.router.navigate(['/home']);
            this.isLoading = false;
      this.toastr.success(res.message);
      

          }
        },
        error: (error) => {
          this.errorMsge = error.error.message;
          this.isLoading = false;
      this.toastr.error(error.error.message);

        },
      });
    } else {
      this.authForm.markAllAsTouched();
    }
  }

  showPassword() {
    this.isShowPassword = !this.isShowPassword;
  }

  ngOnInit(): void {
    this.formInit();
  }
}
