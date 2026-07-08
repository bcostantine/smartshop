import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  title: string = 'Sign in to your smart-shop';
   error: string = "";
  loginForm = new FormGroup(
    {
username: new FormControl('', Validators.required),
password: new FormControl('', Validators.required),
    });
   constructor(private routes: Router) {}

  login() {
    console.log('the credentials: ', this.loginForm.value);
    if (
      this.loginForm.value.username == 'admin' &&
      this.loginForm.value.password == 'admin123'
    ) {
      this.routes.navigate(['modules']);
    } else {
      this.error = 'Wrong username or password';
    }
  }
}

