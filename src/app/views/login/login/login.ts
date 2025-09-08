import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  username = '';
  password = '';

  //constructor(private loginService: Loginservice) { }

  onLogin(): void {
    let clave = this.password;
    //Validar  que la clave cumpla con los requisitos:
    //la contraseña debe tener 8 letras, 1 MAYUSCULA, 1 caracter especial y un numero
    if (!clave || clave.length < 8) {
      alert('❌ La contraseña debe tener mínimo 8 caracteres');
      return;
    }

    let tieneMayuscula = 0;
    let tieneNumero = 0;
    let tieneEspecial = 0;

    for (let c of clave) {
      if (/[A-Z]/.test(c)) {
        tieneMayuscula++;
      } else if (/[0-9]/.test(c)) {
        tieneNumero++;
      } else if (/[^A-Za-z0-9]/.test(c)) {
        tieneEspecial++;
      }
    }

    // Condicionales de validacion de la contraseña
    if (tieneMayuscula === 1) {
      console.log("La contraseña tiene: 1 mayúscula");
    } else {
      console.log(`La contraseña tiene: ${tieneMayuscula} mayúsculas`);
    }

    if (tieneNumero === 1) {
      console.log("La contraseña tiene: 1 número");
    } else {
      console.log(`La contraseña tiene: ${tieneNumero} números`);
    }

    if (tieneEspecial === 1) {
      console.log("La contraseña tiene: 1 caracter especial");
    } else {
      console.log(`La contraseña tiene: ${tieneEspecial} caracteres especiales`);
    }

    // Validación final
    if (clave.length >= 8 && tieneMayuscula > 0 && tieneNumero > 0 && tieneEspecial > 0) {
      alert(`✅ Bienvenido ${this.username}`);
      // this.router.navigate(['/home']);
    } else {
      alert("❌ La contraseña no cumple los requisitos.");
    }


  }
}
