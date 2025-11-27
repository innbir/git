import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product. service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component. html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  quantity = 1;
  selectedImage = '';
  addedToCart = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route. snapshot.paramMap. get('id'));
    this.productService.getProductById(id).subscribe(product => {
      this.product = product;
      if (product) {
        this.selectedImage = product.image;
      }
    });
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (this.product) {
      this. cartService.addToCart(this.product, this.quantity);
      this.addedToCart = true;
      setTimeout(() => this.addedToCart = false, 2000);
    }
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0). map((_, i) => i < Math.round(rating) ? 1 : 0);
  }

  getDiscount(): number {
    if (this.product?. originalPrice) {
      return Math.round((1 - this.product.price / this.product. originalPrice) * 100);
    }
    return 0;
  }
}