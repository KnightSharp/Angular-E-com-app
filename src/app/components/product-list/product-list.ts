import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ProductService } from '../../services/product/product';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart/cart-service';
import { AuthService } from '../../services/auth/auth-service';
import { Router } from '@angular/router';

@Component({
  imports: [DecimalPipe],
  selector: 'app-product-list',
  styleUrl: './product-list.scss',
  templateUrl: './product-list.html',
})
export class ProductList implements OnInit {
  private productService = inject(ProductService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  products = signal<Product[]>([]);
  searchTerm = signal('');
  selectedCategory = signal(''); // '' = toutes les catégories

  // Catégories uniques, déduites des produits
  categories = computed(() => [...new Set(this.products().map(p => p.category))]);

  // Liste filtrée : recherche ET catégorie
  filteredProducts = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const cat = this.selectedCategory();

    return this.products().filter(p => {
      const matchesSearch =
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term);
      const matchesCategory = cat === '' || p.category === cat;
      return matchesSearch && matchesCategory;
    });
  });

  ngOnInit() {
    this.productService.getProducts().subscribe(data => this.products.set(data));
  }

  onSearch(event: Event) {
    this.currentPage.set(1);
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onCategoryChange(event: Event) {
    this.currentPage.set(1);
    this.selectedCategory.set((event.target as HTMLSelectElement).value);
  }

  currentPage = signal(1);
  readonly pageSize = 6;
  totalPages = computed(() => 
    Math.ceil(this.filteredProducts().length / this.pageSize));

  paginatedProducts = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.pageSize;
    return this.filteredProducts().slice(startIndex, startIndex + this.pageSize);
  });
  
  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }


  private cartService = inject(CartService);

  addToCart(product: Product) {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: this.router.url },
      });
      return;
    }

    if (product.stock <= 0) {
      alert('Produit en rupture de stock !');
      return;
    }

    const newStock = product.stock - 1;
    this.productService.updateStock(product.id, newStock).subscribe({
      next: updatedProduct => {
        this.cartService.addToCart(updatedProduct);
        this.products.update(list =>
          list.map(p => p.id === product.id ? updatedProduct : p)
        );
      },
      error: (error: unknown) => {
        console.error('Impossible de mettre à jour le stock du produit.', error);
        alert('Impossible d’ajouter cet article. Réessayez.');
      },
    });
  }


}