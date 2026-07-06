import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, delay, map } from 'rxjs/operators';
import { APP_CONFIG } from '../app-config';

export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  message: string;
  source?: string;
}

export interface ContactResult {
  ok: boolean;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  constructor(private http: HttpClient) {}

  submit(payload: ContactPayload): Observable<ContactResult> {
    const body = { ...payload, source: payload.source ?? 'website', submittedAt: new Date().toISOString() };

    // Dev / not-yet-configured: simulate a successful send.
    if (!APP_CONFIG.contactEndpoint) {
      return of({ ok: true }).pipe(delay(700));
    }

    // Content-Type text/plain keeps this a "simple" request (no CORS preflight).
    // The Apps Script web app responds via a redirect that carries CORS headers,
    // so the JSON result is readable.
    return this.http
      .post<{ result?: string }>(APP_CONFIG.contactEndpoint, JSON.stringify(body), {
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      })
      .pipe(
        map((res) => ({ ok: (res?.result ?? 'success') === 'success' })),
        catchError((err) => throwError(() => err)),
      );
  }
}
