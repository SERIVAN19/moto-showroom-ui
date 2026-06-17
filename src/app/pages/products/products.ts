import { Component } from '@angular/core';
import { Product } from '../../services/products';
import { Products } from '../../services/products';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class Productos {

  products: Product[] = [];
  
  constructor(private product: Products) {
    this.products = this.product.getProducts();
  }
  
}
