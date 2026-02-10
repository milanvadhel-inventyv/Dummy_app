import { Component, inject, signal } from '@angular/core';
import { Aiservice } from '../../service/aiservice';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  imports: [FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  prompt = signal('');
  TextResponse = signal<string>('');
  aiservice = inject(Aiservice);
  Gemini() {
    console.log(this.prompt());
    this.aiservice.Genratetext(this.prompt()).subscribe((response) => {
      this.TextResponse.set(response.candidates[0].content.parts[0].text);
    });
    console.log(this.TextResponse());
  }
}
