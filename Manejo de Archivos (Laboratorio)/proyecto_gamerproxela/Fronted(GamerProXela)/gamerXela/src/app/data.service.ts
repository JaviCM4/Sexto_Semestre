import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private data: any = {};

  constructor() {}

  getData(key: string): any {
    return this.data[key];
  }

  setData(key: string, value: any): void {
    this.data[key] = value;
  }

  resetData() {
    this.data = {};
  }
}
