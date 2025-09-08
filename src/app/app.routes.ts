import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Login } from './views/login/login/login';

export const routes: Routes = [
    {path: "",redirectTo: 'login',pathMatch: 'full'
},
{path:'login', component: Login}

];



