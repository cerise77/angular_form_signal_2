import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Item } from "../interface/item";

@Injectable({providedIn: 'root'})

export class HttpService{
    constructor(private http: HttpClient){}

    getData(): Observable<Item[]>{
        return this.http.get<Item[]>('assets/table.json')
    }
}