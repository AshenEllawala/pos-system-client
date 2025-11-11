import {Component, inject, OnInit, ViewChild} from '@angular/core';
import {Order, OrderService} from '../../services/order.service';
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
import {CurrencyPipe, DatePipe, NgIf} from '@angular/common';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {MatTooltip} from '@angular/material/tooltip';
import {MatInput} from '@angular/material/input';
import {MatChipsModule} from '@angular/material/chips';

@Component({
  selector: 'app-dashboard-orders-page',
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
    MatInput,
    DatePipe,
    MatChipsModule
  ],
  templateUrl: './dashboard-orders-page.component.html',
  styleUrl: './dashboard-orders-page.component.scss'
})
export class DashboardOrdersPageComponent implements OnInit {
  private orderService = inject(OrderService);

  displayedColumns: string[] = ['customerId', 'totalAmount', 'orderDate', 'status', 'actions'];
  dataSource = new MatTableDataSource<Order>([]);
  isLoading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.loadOrders();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadOrders() {
    this.isLoading = true;
    this.orderService.loadAllOrders().subscribe({
      next: (response) => {
        this.dataSource.data = response.dataList || [];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load orders:', error);
        this.isLoading = false;
        alert('Failed to load orders. Please try again.');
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

  deleteOrder(order: Order) {
    if (confirm(`Are you sure you want to delete this order?`)) {
      this.orderService.deleteOrder(order._id!).subscribe({
        next: (response) => {
          this.loadOrders();
        },
        error: (error) => {
          console.error('Failed to delete order:', error);
          alert('Failed to delete order. Please try again.');
        }
      });
    }
  }

}
