import { AuthLayout } from './../../layouts/auth-layout/auth-layout';
import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import path from 'path';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayout,

    children: [
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/register/register').then((c) => c.Register),
        title: 'register',
      },
      {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then((c) => c.Login),
        title: 'login',
      },
      {
        path: 'forget-password',
        loadComponent: () =>
          import('./pages/forget-password/forget-password').then((c) => c.ForgetPassword),
        title: 'forget-password',
      },
    ],
  },
];
