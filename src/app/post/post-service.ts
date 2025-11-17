import { HttpClient } from '@angular/common/http'; //Como retorna obsrvable tipo rxjs:
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//Siempre el interfaz:
import { PostInterface } from './post-interface';

@Injectable({
  providedIn: 'root'
})

export class PostService {
  private apiURL = 'http://localhost:3000/employees';

  //Inject- HttpClient
  constructor(private http: HttpClient) {}

  getAll(): Observable<PostInterface[]>{
    //al inyectado 
    return this.http.get<PostInterface[]>(this.apiURL);
  }

  find(id: any): Observable<any>{
    return this.http.get(`${this.apiURL}/${id}`);
  }

  create(data: PostInterface): Observable<any>{
    return this.http.post(this.apiURL, data);
  }

  update(id:any, data: any): Observable<any>{
    return this.http.put(`${this.apiURL}/${id}`, data);
  }

  delete(id: number): Observable<void>{
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }

}
