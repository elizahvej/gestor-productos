import { Component, OnInit, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <section class="container">
      <a routerLink="/productos" class="back-link">← Volver al listado</a>

      @if (loading()) {
        <div class="state-box">Cargando detalle del producto...</div>
      } @else if (error()) {
        <div class="error-box">
          <p>{{ error() }}</p>
          <button (click)="loadProduct()" class="btn-secondary">Reintentar</button>
        </div>
      } @else if (product(); as prod) {
        <article class="detail-card">
          <img [src]="prod.image" [alt]="prod.name" class="product-img" />
          
          <h1>{{ prod.name }}</h1>
          <p class="description">{{ prod.description }}</p>

          <dl class="specs">
            <dt>Precio</dt>
            <dd>{{ prod.price | currency:'EUR' }}</dd>

            <dt>Categoría</dt>
            <dd>{{ prod.category }}</dd>

            <dt>Estado</dt>
            <dd>
              <span class="badge" [class.active]="prod.active" [class.inactive]="!prod.active">
                {{ prod.active ? 'activo' : 'inactivo' }}
              </span>
            </dd>

            <dt>_id</dt>
            <dd class="mono">{{ prod._id }}</dd>
          </dl>

          @if (deleteError()) {
            <div class="error-box">{{ deleteError() }}</div>
          }

          <div class="actions">
            <a [routerLink]="['/producto', prod._id, 'editar']" class="btn-primary">
              Editar
            </a>
            <button 
              (click)="onDelete()" 
              [disabled]="deleting()" 
              class="btn-danger">
              {{ deleting() ? 'Eliminando...' : 'Eliminar' }}
            </button>
          </div>
        </article>
      }
    </section>
  `
})
export class ProductDetailComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly router = inject(Router);

  id = input.required<string>();

  product = signal<Product | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  deleting = signal<boolean>(false);
  deleteError = signal<string | null>(null);

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(): void {
    this.loading.set(true);
    this.error.set(null);

    this.productsService.getById(this.id()).subscribe({
      next: (data: any) => {
        if (data?.error) {
          this.error.set(`Error de la API: ${data.error}`);
        } else {
          this.product.set(data);
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.error || 'Error al obtener los datos del producto.');
        this.loading.set(false);
      }
    });
  }

  onDelete(): void {
    const confirmed = confirm('¿Estás seguro de que deseas eliminar este producto?');
    if (!confirmed) return;

    this.deleting.set(true);
    this.deleteError.set(null);

    this.productsService.delete(this.id()).subscribe({
      next: (res: any) => {
        if (res?.error) {
          this.deleteError.set(res.error);
          this.deleting.set(false);
          return;
        }
        this.router.navigate(['/productos']);
      },
      error: (err) => {
        this.deleteError.set(err.error?.error || 'No se pudo eliminar el producto.');
        this.deleting.set(false);
      }
    });
  }
}