import {inject, Injectable} from '@angular/core';
import {environment} from '../../environments/environment.development';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  http: HttpClient = inject(HttpClient);

  public login(email: any, password: any): Observable<any> {
    const loginUrl = environment.baseUrl + environment.loginEndpoint;
    return this.http.post(loginUrl, {
      email: email, password: password
    })
  }

  public signup(fullName: any, email: any, password: any): Observable<any> {
    // Backend expects the field name to be name (not fullName).
    const signupUrl = environment.baseUrl + environment.signupEndpoint;
    return this.http.post(signupUrl, {
      name: fullName, email: email, password: password
    })
  }
}
