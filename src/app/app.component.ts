import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ManagementComponent } from './modules/management/management/management.component';
import { UsersComponent } from './modules/management/users/users.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'smart-shop';
}
