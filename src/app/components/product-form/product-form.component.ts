import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { ProductPayload } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="container">
      <a routerLink="/productos" class="back-link">← Volver al listado</a>

      <h1>{{ isEditMode() ? 'Editar producto' : 'Nuevo producto' }}</h1>
      @if (isEditMode()) {
        <p class="mono">_id: {{ id() }}</p>
      }

      @if (loadingInitial()) {
        <div class="state-box">Cargando datos del producto...</div>
      } @else {
        <form (ngSubmit)="onSubmit()" #productForm="ngForm" class="form-card">
          <label>
            Nombre
            <input type="text" name="name" [(ngModel)]="formData().name" required />
          </label>

          <label>
            Descripción
            <textarea name="description" [(ngModel)]="formData().description" required></textarea>
          </label>

          <label>
            Precio (€)
            <input type="number" step="0.01" name="price" [(ngModel)]="formData().price" required min="0" />
          </label>

          <label>
            Categoría
            <select name="category" [(ngModel)]="formData().category" required>
              @for (cat of categories(); track cat) {
                <option [value]="cat">{{ cat }}</option>
              }
            </select>
          </label>

          <label>
            URL de imagen
            <input type="url" name="image" [(ngModel)]="formData().image" required />
          </label>

          <label class="checkbox-row">
            <input type="checkbox" name="active" [(ngModel)]="formData().active" />
            Producto activo
          </label>

          @if (submitError()) {
            <div class="error-box">{{ submitError() }}</div>
          }

          <div class="actions">
            <button type="submit" [disabled]="submitting() || productForm.invalid" class="btn-primary">
              {{ submitting() ? 'Guardando...' : (isEditMode() ? 'Guardar cambios' : 'Crear producto') }}
            </button>
            <a routerLink="/productos" class="btn-secondary">Cancelar</a>
          </div>
        </form>
      }
    </section>
  `
})
export class ProductFormComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly router = inject(Router);

  id = input<string>();
  isEditMode = computed(() => Boolean(this.id()));

  categories = signal<string[]>(['hombre', 'mujer', 'niño']);
  loadingInitial = signal<boolean>(false);
  submitting = signal<boolean>(false);
  submitError = signal<string | null>(null);

  formData = signal<ProductPayload>({
    name: '',
    description: '',
    price: 0,
    category: 'mujer',
    image: 'https://peticiones.online',
    active: true
  });

  ngOnInit(): void {
    this.loadCategories();
    if (this.isEditMode()) {
      this.loadProductData(this.id()!);
    }
  }

  private loadCategories(): void {
    this.productsService.getCategories().subscribe({
      next: (cats) => {
        if (Array.isArray(cats) && cats.length > 0) {
          this.categories.set(cats);
        }
      }
    });
  }

  private loadProductData(productId: string): void {
    this.loadingInitial.set(true);
    this.productsService.getById(productId).subscribe({
      next: (prod: any) => {
        if (prod?.error) {
          this.submitError.set(prod.error);
        } else {
          this.formData.set({
            name: prod.name,
            description: prod.description,
            price: prod.price,
            category: prod.category,
            image: prod.image,
            active: prod.active
          });
        }
        this.loadingInitial.set(false);
      },
      error: (err) => {
        this.submitError.set(err.error?.error || 'Error cargando el producto para editar.');
        this.loadingInitial.set(false);
      }
    });
  }

  onSubmit(): void {
    this.submitting.set(true);
    this.submitError.set(null);

    const request$ = this.isEditMode()
      ? this.productsService.update(this.id()!, this.formData())
      : this.productsService.create(this.formData());

    request$.subscribe({
      next: (res: any) => {
        if (res?.error) {
          this.submitError.set(res.error);
          this.submitting.set(false);
          return;
        }
        this.router.navigate(['/productos']);
      },
      error: (err) => {
        this.submitError.set(err.error?.error || 'Ocurrió un error al guardar el producto.');
        this.submitting.set(false);
      }
    });
  }
}