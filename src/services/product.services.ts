import { Injectable } from '@angular/core';
import { IProduct } from '../app/Model/Product.Model';
import { loggerServices } from './loggerservices';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

const BASE_URL = 'https://angular-d1158-default-rtdb.firebaseio.com';

@Injectable({
  providedIn: 'root'
})
export class ProductServices {
  getProductByIdFromFirebase(id: string): Observable<IProduct> {
    return this.http.get<IProduct>(`${BASE_URL}/product/${id}.json`);
  }

  constructor(private http: HttpClient, private logger: loggerServices) {}

  getProduct(): Observable<IProduct[]> {
    this.logger.logInformation('Products list fetched');
    return this.http.get<{ [key: string]: IProduct }>(`${BASE_URL}/product.json`).pipe(
      map((responseData) => {
        const products: IProduct[] = [];
        for (const key in responseData) {
          if (responseData.hasOwnProperty(key)) {
            products.push({ ...responseData[key], id: key });
          }
        }
        return products;
      })
    );
  }

  addProducts(product: IProduct): Observable<any> {
    const customProduct = {
      name: product.name,
      brand: product.brand,
      price: product.price,
      imageUrl: product.imageUrl,
      manufacturedYear: product.manufacturedYear,
    };
    return this.http.post(`${BASE_URL}/product.json`, customProduct);
  }

  getProductById(id: string) {
    return this.http.get(BASE_URL + `/product/${id}.json`).pipe(map((responseData)=>{
      return {...responseData,id};
    }));
  
  }

  updateProduct(Product: IProduct) {
    const customProduct = {
      name: Product.name,
      brand: Product.brand,
      price: Product.price,
      imageUrl: Product.imageUrl,
      manufacturedYear: Product.manufacturedYear,
    };

    return this.http.put(BASE_URL + `/product/${Product.id}.json`,customProduct);
  }

  deleteProduct(id:string){
    return this.http.delete(BASE_URL + `/product/${id}.json`);
  }
}
