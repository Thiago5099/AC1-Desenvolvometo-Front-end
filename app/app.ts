import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BlogComponents} from './Components/blog-components/blog-components';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BlogComponents],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('P1');
}
