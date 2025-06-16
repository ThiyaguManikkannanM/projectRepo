import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { IProduct } from '../../Model/Product.Model';
import { ProductServices } from '../../../services/product.services';

@Component({
  selector: 'app-product-upset',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-upset.component.html',
  styleUrls: ['./product-upset.component.css'],
})
export class ProductUpsetComponent implements OnInit {
  product: IProduct = {
    name: '',
    price: '',
    imageUrl: '',
    id: '',
    brand: '',
    manufacturedYear: '',
  };

  form!: FormGroup;
  id: string = '';
  isEditMode: boolean = false;

  constructor(
    private productservices: ProductServices,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();

    this.route.params.subscribe((params: Params) => {
      this.id = params['id'];

      if (this.id) {
        this.isEditMode = true;

        this.productservices.getProductByIdFromFirebase(this.id).subscribe({
          next: (product: IProduct) => {
            this.product = { ...product, id: this.id };
            this.populateForm();
          },
          error: (err) => {
            console.error('Failed to fetch product:', err);
            this.router.navigate(['/']);
          }
        });
      }
    });
  }

  initForm() {
    this.form = new FormGroup({
      name: new FormControl('', Validators.required),
      brand: new FormControl('', Validators.required),
      price: new FormControl('', Validators.required),
      imageUrl: new FormControl('', Validators.required),
      manufacturedYear: new FormControl('', Validators.required),
    });
  }

  populateForm() {
    this.form.patchValue({
      name: this.product.name,
      brand: this.product.brand,
      price: this.product.price,
      imageUrl: this.product.imageUrl,
      manufacturedYear: this.product.manufacturedYear,
    });
  }

  AddProduct() {
    const formValue = this.form.value;
    this.product = {
      ...this.product,
      name: formValue.name,
      brand: formValue.brand,
      price: formValue.price,
      imageUrl: formValue.imageUrl,
      manufacturedYear: formValue.manufacturedYear,
    };

    if (!this.isEditMode) {
      this.product.id = Math.random().toString();
      this.productservices.addProducts(this.product).subscribe(() => {
        this.router.navigateByUrl(`/`);
      });
    } else {
      this.product.id = this.id;
      this.productservices.updateProduct(this.product).subscribe(() => {
        this.router.navigateByUrl(`/product/${this.product.id}`);
      });
    }

    this.form.reset();
  }

  onBack() {
    if (this.isEditMode) {
      this.router.navigateByUrl(`/product/${this.product.id}`);
    } else {
      this.router.navigateByUrl(`/`);
    }
  }
}
