
// import { Component } from '@angular/core';
// import { FormBuilder, Validators } from '@angular/forms';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {

//   constructor(private fb: FormBuilder) {}

//   loginForm = this.fb.group({
//     email: ['', [Validators.required, Validators.email]],
//     password: ['', [Validators.required, Validators.minLength(6)]]
//   });

//   onSubmit() {

//     if (this.loginForm.valid) {

//       const userData = {
//         email: this.loginForm.value.email,
//         password: this.loginForm.value.password
//       };

//       // Store data in local storage
//       localStorage.setItem('user', JSON.stringify(userData));

//       console.log("Stored Data:", userData);

//       alert("Login Successful");
//     }

//   }

// }
// import { Component } from '@angular/core';
// import { FormBuilder, Validators } from '@angular/forms';
// import * as bcrypt from 'bcryptjs';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {

//   constructor(private fb: FormBuilder) {}

//   loginForm = this.fb.group({
//     email: ['', [Validators.required, Validators.email]],
//     password: ['', [Validators.required, Validators.minLength(6)]]
//   });

//   onSubmit() {

//     if (this.loginForm.valid) {

//       const plainPassword = this.loginForm.value.password || '';

//       // Hash password
//       const salt = bcrypt.genSaltSync(10);
//       const hashedPassword = bcrypt.hashSync(plainPassword, salt);

//       const userData = {
//         email: this.loginForm.value.email,
//         password: hashedPassword
//       };

//       // Store hashed password in Local Storage
//       localStorage.setItem('user', JSON.stringify(userData));

//       console.log("Stored Data:", userData);

//       alert("Login Successful");

//       // Clear form inputs
//       this.loginForm.reset();

//     }

//   }

// }
import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import * as bcrypt from 'bcryptjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private fb: FormBuilder) {}

  showPassword: boolean = false;

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  // onSubmit() {

  //   if (this.loginForm.valid) {

  //     const plainPassword = this.loginForm.value.password || '';

  //     const salt = bcrypt.genSaltSync(10);
  //     const hashedPassword = bcrypt.hashSync(plainPassword, salt);

  //     const userData = {
  //       email: this.loginForm.value.email,
  //       password: hashedPassword
  //     };

  //     localStorage.setItem('user', JSON.stringify(userData));

  //     alert("Login Successful");

  //     this.loginForm.reset();

  //   }

  // }
  onSubmit() {

  if (this.loginForm.valid) {

    const plainPassword = this.loginForm.value.password || '';

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(plainPassword, salt);

    const userData = {
      email: this.loginForm.value.email,
      password: hashedPassword
    };

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Add new user
    users.push(userData);

    // Store updated list
    localStorage.setItem('users', JSON.stringify(users));

    alert("Login Successful");

    this.loginForm.reset();
  }

}

}