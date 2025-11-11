import {Component, inject, OnInit, ViewChild} from '@angular/core';
import {Product, ProductService} from '../../services/product.service';
import {MatDialog} from '@angular/material/dialog';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef, MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {MatCard, MatCardContent} from '@angular/material/card';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {CurrencyPipe, NgIf} from '@angular/common';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {MatTooltip} from '@angular/material/tooltip';
import {MatInput} from '@angular/material/input';

@Component({
  selector: 'app-dashboard-product-page',
  imports: [
    MatCard,
    MatButton,
    MatIcon,
    MatCardContent,
    MatFormField,
    MatLabel,
    MatProgressSpinner,
    NgIf,
    MatTable,
    MatSort,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatCell,
    MatCellDef,
    CurrencyPipe,
    MatIconButton,
    MatTooltip,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderRowDef,
    MatPaginator,
    MatInput
  ],
  templateUrl: './dashboard-product-page.component.html',
  styleUrl: './dashboard-product-page.component.scss'
})
export class DashboardProductPageComponent implements OnInit {
  private productService = inject(ProductService);

  displayedColumns: string[] = ['name', 'description', 'price', 'quantity', 'category', 'actions'];
  dataSource = new MatTableDataSource<Product>([]);
  isLoading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.loadProducts();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadProducts() {
    this.isLoading = true;
    this.productService.loadAllProducts().subscribe({
      next: (response) => {
        this.dataSource.data = response.dataList || [];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load products:', error);
        this.isLoading = false;
        alert('Failed to load products. Please try again.');
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  deleteProduct(product: Product) {
    if (confirm(`Are you sure you want to delete ${product.name}?`)) {
      this.productService.deleteProduct(product._id!).subscribe({
        next: (response) => {
          this.loadProducts();
        },
        error: (error) => {
          console.error('Failed to delete product:', error);
          alert('Failed to delete product. Please try again.');
        }
      });
    }
  }

}
