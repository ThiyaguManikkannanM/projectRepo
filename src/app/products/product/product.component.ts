import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../Model/Product.Model';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductServices } from '../../../services/product.services';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from '../../share/spinner/spinner.component';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule,SpinnerComponent],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  product!: IProduct;
  id: string = '';
  isLoading:boolean=true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductServices
  ) {}
  ngOnInit() {
    this.route.params.subscribe((routeParams) => {
      this.id = routeParams['id'];
      if (this.id) {
        this.productService.getProductByIdFromFirebase(this.id).subscribe((responseData: IProduct) => {
          this.product = { ...responseData, id: this.id };
          this.isLoading=false;
        });
      }
    });
  }
  
  

  onEdit() {
    this.router.navigate(['product-upset', this.id]);
  }

  onBack() {
    this.router.navigate(['/']);
  }

  onRefresh() {
    this.router.navigate(['product', this.id], { relativeTo: this.route });
  }

  onDelete(){
    this.productService.deleteProduct(this.id).subscribe(()=>{
      this.router.navigate(['/']);
    })
  }
}
