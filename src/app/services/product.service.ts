import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      brand: 'Apple',
      price: 1199,
      originalPrice: 1299,
      image: 'https://images.unsplash. com/photo-1695048133142-1a20484d2569?w=400',
      images: [
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800'
      ],
      description: 'The most powerful iPhone ever with A17 Pro chip, titanium design, and advanced camera system.',
      specs: {
        display: '6. 7" Super Retina XDR OLED',
        processor: 'A17 Pro Bionic',
        ram: '8GB',
        storage: '256GB',
        camera: '48MP + 12MP + 12MP',
        battery: '4422 mAh'
      },
      rating: 4.9,
      reviews: 2847,
      inStock: true,
      featured: true,
      category: 'flagship'
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      price: 1299,
      originalPrice: 1399,
      image: 'https://images.unsplash. com/photo-1610945265064-0e34e5519bbf?w=400',
      images: [
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800'
      ],
      description: 'Ultimate productivity with S Pen, AI features, and the best Galaxy camera yet.',
      specs: {
        display: '6.8" Dynamic AMOLED 2X',
        processor: 'Snapdragon 8 Gen 3',
        ram: '12GB',
        storage: '256GB',
        camera: '200MP + 12MP + 50MP + 10MP',
        battery: '5000 mAh'
      },
      rating: 4.8,
      reviews: 1923,
      inStock: true,
      featured: true,
      category: 'flagship'
    },
    {
      id: 3,
      name: 'Google Pixel 8 Pro',
      brand: 'Google',
      price: 999,
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
      description: 'The best of Google AI in a beautifully designed phone with amazing camera capabilities.',
      specs: {
        display: '6.7" LTPO OLED',
        processor: 'Google Tensor G3',
        ram: '12GB',
        storage: '128GB',
        camera: '50MP + 48MP + 48MP',
        battery: '5050 mAh'
      },
      rating: 4. 7,
      reviews: 1456,
      inStock: true,
      featured: true,
      category: 'flagship'
    },
    {
      id: 4,
      name: 'OnePlus 12',
      brand: 'OnePlus',
      price: 799,
      originalPrice: 899,
      image: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=400',
      description: 'Flagship killer with Hasselblad camera and blazing fast performance.',
      specs: {
        display: '6.82" LTPO AMOLED',
        processor: 'Snapdragon 8 Gen 3',
        ram: '16GB',
        storage: '256GB',
        camera: '50MP + 64MP + 48MP',
        battery: '5400 mAh'
      },
      rating: 4. 6,
      reviews: 892,
      inStock: true,
      featured: false,
      category: 'flagship'
    },
    {
      id: 5,
      name: 'Samsung Galaxy A54',
      brand: 'Samsung',
      price: 449,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      description: 'Premium mid-range experience with flagship features at an affordable price.',
      specs: {
        display: '6.4" Super AMOLED',
        processor: 'Exynos 1380',
        ram: '8GB',
        storage: '128GB',
        camera: '50MP + 12MP + 5MP',
        battery: '5000 mAh'
      },
      rating: 4.5,
      reviews: 2341,
      inStock: true,
      featured: false,
      category: 'mid-range'
    },
    {
      id: 6,
      name: 'iPhone 15',
      brand: 'Apple',
      price: 799,
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
      description: 'Dynamic Island, 48MP camera, and USB-C.  Everything you need.',
      specs: {
        display: '6.1" Super Retina XDR OLED',
        processor: 'A16 Bionic',
        ram: '6GB',
        storage: '128GB',
        camera: '48MP + 12MP',
        battery: '3349 mAh'
      },
      rating: 4. 8,
      reviews: 3421,
      inStock: true,
      featured: true,
      category: 'flagship'
    },
    {
      id: 7,
      name: 'Xiaomi 14 Pro',
      brand: 'Xiaomi',
      price: 699,
      originalPrice: 799,
      image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400',
      description: 'Leica optics meet cutting-edge technology for photography enthusiasts.',
      specs: {
        display: '6.73" LTPO AMOLED',
        processor: 'Snapdragon 8 Gen 3',
        ram: '12GB',
        storage: '256GB',
        camera: '50MP + 50MP + 50MP',
        battery: '4880 mAh'
      },
      rating: 4. 6,
      reviews: 567,
      inStock: true,
      featured: false,
      category: 'flagship'
    },
    {
      id: 8,
      name: 'Nothing Phone (2)',
      brand: 'Nothing',
      price: 599,
      image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400',
      description: 'Unique Glyph interface and clean Android experience.',
      specs: {
        display: '6.7" LTPO OLED',
        processor: 'Snapdragon 8+ Gen 1',
        ram: '12GB',
        storage: '256GB',
        camera: '50MP + 50MP',
        battery: '4700 mAh'
      },
      rating: 4. 4,
      reviews: 423,
      inStock: true,
      featured: false,
      category: 'mid-range'
    }
  ];

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(this.products.find(p => p.id === id));
  }

  getFeaturedProducts(): Observable<Product[]> {
    return of(this.products.filter(p => p. featured));
  }

  getProductsByBrand(brand: string): Observable<Product[]> {
    return of(this.products.filter(p => p.brand. toLowerCase() === brand. toLowerCase()));
  }

  searchProducts(query: string): Observable<Product[]> {
    const searchTerm = query.toLowerCase();
    return of(this.products. filter(p => 
      p.name.toLowerCase(). includes(searchTerm) ||
      p.brand.toLowerCase().includes(searchTerm) ||
      p. description.toLowerCase().includes(searchTerm)
    ));
  }
}