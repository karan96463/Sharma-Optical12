import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
  standalone: true,
  imports:[CommonModule],
})
export class Product {
  product = [
    {
      id: 1,
      name: 'Lenskart Hustlr Screen Glasses',
      rating: 4.8,
      reviews: 5031,
      price: 1000,
      oldPrice: 2000,
      discount: '50% OFF',
      size: 'Medium',
      colors: ['#000000', '#6b7280', '#f87171', '#1d4ed8'],
      image: '/assets/photo/men.jpeg'
    },
    {
      id: 2,
      name: 'Premium Women Frames',
      rating: 4.8,
      reviews: 5031,
      price: 1000,
      oldPrice: 2000,
      discount: '50% OFF',
      size: 'Medium',
      colors: ['#000000', '#6b7280', '#f97316', '#1d4ed8'],
      image: '/assets/photo/women.jpeg'
    },
    {
      id: 3,
      name: 'Kids Eyewear Collection',
      rating: 4.8,
      reviews: 5031,
      price: 1000,
      oldPrice: 2000,
      discount: '50% OFF',
      size: 'Medium',
      colors: ['#000000', '#6b7280', '#f97316', '#1d4ed8'],
      image: '/assets/photo/kid.jpeg'
    },
    {
      id: 4,
      name: 'Blue Light Blocking Glasses',
      rating: 4.8,
      reviews: 5031,
      price: 1000,
      oldPrice: 2000,
      discount: '50% OFF',
      size: 'Medium',
      colors: ['#000000', '#6b7280', '#f97316', '#1d4ed8'],
      image: '/assets/photo/download.png'
    },
    {
      id: 5,
      name: 'Classic Round Frames',
      rating: 4.8,
      reviews: 5031,
      price: 1000,
      oldPrice: 2000,
      discount: '50% OFF',
      size: 'Medium',
      colors: ['#000000', '#6b7280', '#f97316', '#1d4ed8'],
      image: '/assets/photo/men.jpeg'
    },
    {
      id: 6,
      name: 'Lenskart Hustlr Screen Glasses',
      rating: 4.8,
      reviews: 373,
      price: 500,
      oldPrice: 2000,
      discount: '75% OFF',
      size: 'Extra Wide • Amethyst',
      colors: ['#8b5cf6', '#f87171', '#6b7280', '#1d4ed8'],
      image: '/assets/photo/women.jpeg'
    }
  ];
}
