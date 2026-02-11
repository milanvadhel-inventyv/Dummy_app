import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GeminiResponse } from '../Interface/gemini-response';

@Injectable({
  providedIn: 'root',
})
export class Aiservice {
  private httpclient = inject(HttpClient);
  private Api_key: string = 'AIzaSyAX1_LpdRvkl9UZI-FBK-VKPCKp9_hSjBo';
  private Api_Url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${this.Api_key}`;
  headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  Genratetext(prompt: string) {
    const body = {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    };
    console.log('Service', prompt);
    return this.httpclient.post<GeminiResponse>(this.Api_Url, body, { headers: this.headers });
  }
}
