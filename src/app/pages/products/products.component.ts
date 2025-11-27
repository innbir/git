import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductCardComponent } from '../../components/product-card/product-card. component';
import { ProductService } from '../../services/product. service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './products. component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchQuery = '';
  selectedBrand = '';
  selectedSort = 'featured';
  priceRange = { min: 0, max: 2000 };
  
  brands: string[] = [];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.productService.getProducts(). subscribe(products => {
      this.products = products;
      this.brands = [... new Set(products. map(p => p.brand))];
      
      this.route.queryParams.subscribe(params => {
        if (params['brand']) {
          this. selectedBrand = params['brand'];
        }
        this.applyFilters();
      });
    });
  }

  applyFilters(): void {
    let result = [... this.products];
    
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      result = result. filter(p => 
        p.name.toLowerCase(). includes(query) || 
        p. brand.toLowerCase().includes(query)
      );
    }
    
    if (this.selectedBrand) {
      result = result.filter(p => p.brand. toLowerCase() === this. selectedBrand. toLowerCase());
    }
    
    result = result.filter(p => p.price >= this. priceRange.min && p.price <= this.priceRange.max);
    
    switch (this.selectedSort) {
      case 'price-low':
        result.sort((a, b) => a. price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result. sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result. sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    
    this.filteredProducts = result;
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedBrand = '';
    this.selectedSort = 'featured';
    this.priceRange = { min: 0, max: 2000 };
    this.applyFilters();
  }
}