import { Component } from '@angular/core';
import { IProduct } from '../Model/Product.Model';
import { ProductServices } from '../../services/product.services';
import { ProductCardComponent } from './product-card/product-card.component';
import { CommonModule } from '@angular/common';
import { ProductUpsetComponent } from './product-upset/product-upset.component';
import { SpinnerComponent } from '../share/spinner/spinner.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/compiler';

@Component({
  selector: 'app-products',
  standalone: true,  
  imports: [ProductCardComponent, CommonModule,SpinnerComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
 
})
export class ProductsComponent {
  products: IProduct[] = [];
  visibility: boolean = true;
  isLoading:boolean=true;

  constructor(private productService: ProductServices) {}

  ngOnInit() {
    this.productService.getProduct().subscribe((responseData) => {
      this.products = responseData;
      this.isLoading=false;
    });
  }
  
}
