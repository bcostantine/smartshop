import { Component } from '@angular/core';
import { UsersComponent } from '../users/users.component';
import { RolesComponent } from '../roles/roles.component';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-management',
  imports: [RouterOutlet],
  templateUrl: './management.component.html',
  styleUrl: './management.component.css',
})
export class ManagementComponent {}
