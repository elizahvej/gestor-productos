import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <section class="container">
      <header class="header">
        <div>
          <h1>Catálogo de productos</h1>
          <p class="subtitle">{{ products().length }} productos cargados</p>
        </div>
        <a routerLink="/producto/nuevo" class="btn-primary">+ Nuevo producto</a>
      </header>

      @if (loading()) {
        <div class="state-box">Cargando catálogo de productos...</div>
      } @else if (error()) {
        <div class="error-box">
          <p>{{ error() }}</p>
          <button (click)="loadProducts()" class="btn-secondary">Reintentar</button>
        </div>
      } @else {
        <div class="product-list">
          @for (item of products(); track item._id) {
            <a [routerLink]="['/producto', item._id]" class="product-card">
              <div class="product-info">
                <h3>{{ item.name }}</h3>
                <div class="meta">
                  <span>{{ item.category }}</span>
                  <span class="badge" [class.active]="item.active" [class.inactive]="!item.active">
                    {{ item.active ? 'activo' : 'inactivo' }}
                  </span>
                </div>
              </div>
              <div class="product-price">
                <strong>{{ item.price | currency:'EUR' }}</strong>
                <span class="arrow">›</span>
              </div>
            </a>
          } @empty {
            <p>No hay productos disponibles en el catálogo.</p>
          }
        </div>
      }
    </section>
  `
})
export class ProductListComponent implements OnInit {
  private readonly productsService = inject(ProductsService);

  products = signal<Product[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.productsService.getAll().subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        const apiMsg = err.error?.error || 'No se pudo conectar con el servidor para cargar el catálogo.';
        this.error.set(apiMsg);
        this.loading.set(false);
      }
    });
  }
}