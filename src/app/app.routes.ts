import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './modules/layout/auth-layout/auth-layout.component';
import { LoginComponent } from './modules/authentication/login/login.component';
import { RegisterComponent } from './modules/authentication/register/register.component';
import { ShopLayoutComponent } from './modules/layout/shop-layout/shop-layout.component';
import { HomeComponent } from './modules/home/home/home.component';
import { ProductsComponent } from './modules/products/products.component';
import { InventoriesComponent } from './modules/inventories/inventories.component';
import { SalesComponent } from './modules/sales/sales.component';
import { StaffsComponent } from './modules/staffs/staffs.component';
import { ExpensesComponent } from './modules/expenses/expenses.component';
import { CustomersComponent } from './modules/customers/customers.component';
import { ManagementComponent } from './modules/management/management/management.component';
import { UsersComponent } from './modules/management/users/users.component';
import { RolesComponent } from './modules/management/roles/roles.component';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      {
        path: 'login',
        component: LoginComponent,
      },
      {
        path: 'register',
        component: RegisterComponent,
      },
    ],
  },

  {
    path: 'modules',
    component: ShopLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'products',
        component: ProductsComponent,
      },
      {
        path: 'inventories',
        component: InventoriesComponent,
      },
      {
        path: 'sales',
        component: SalesComponent,
      },
      {
        path: 'staffs',
        component: StaffsComponent,
      },
      {
        path: 'expenses',
        component: ExpensesComponent,
      },
      {
        path: 'customers',
        component: CustomersComponent,
      },

      {
        path: 'management',
        component: ManagementComponent,
        children: [
          {
            path: 'users',
            component: UsersComponent,
          },
          {
            path: 'roles',
            component: RolesComponent,
          },
        ],
      },
    ],
  },
];
