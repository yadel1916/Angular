import { Component, signal } from '@angular/core';
import { RouterOutlet, provideRouter, RouterLink,} from '@angular/router';
import { bootstrapApplication } from '@angular/platform-browser';  // Permite iniciar la aplicación
import { routes } from './app.routes';  // Importa las rutas definidas

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto-angular');
}

bootstrapApplication(App,{
  providers: [provideRouter(routes)],  // Proporcionamos las rutas al bootstrap
}).catch(err => console.error(err));  // Manejo de errores

