import { Component, Input } from '@angular/core';
import { IProduct } from '../../Model/Product.Model'; 
import { Router } from '@angular/router';
import { CardStyleDirective } from '../../_directives/card-style.directive';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,  
  imports: [CommonModule, CardStyleDirective],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: IProduct; 

  constructor(private router:Router){}
  onDetailsPage() {
    this.router.navigate(['product', this.product.id]);
  }
  
}
