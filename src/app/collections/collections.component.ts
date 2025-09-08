import { HttpClient } from '@angular/common/http';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-collections',
  templateUrl: './collections.component.html',
  styleUrls: ['./collections.component.scss']
})
export class CollectionsComponent implements OnInit, OnDestroy {

  searchText: string = '';  
  products: any[] = [];
  private subscription!: Subscription;

  constructor(private http: HttpClient) {}

  public ngOnInit(): void {
    this.subscription = this.http.get<any[]>('assets/products.json')
      .subscribe(data => {
        this.products = data;
      });
  }

  public ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
