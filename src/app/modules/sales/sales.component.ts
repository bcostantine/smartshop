import { Component } from '@angular/core';
import { SaleFormComponent } from './sale-form/sale-form.component';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-sales',
  imports: [SaleFormComponent, NgClass],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.css',
})
export class SalesComponent {
  totalSales = '4,850';
  orders = 38;
  products = 112;
  pendingPayment = 5;

  viewMode = 'table';
  buttonLabel = '+ New Sale';

  tableColumns: string[] = [
    'Invoice No.',
    'Customer',
    'Product',
    'Quantity',
    'Unit price',
    'Total',
    'Date',
    'Status',
    'Actions',
  ];

  tableData: any = [
    {
      number: 'INV-1001',
      customer: 'Rogers Valency',
      product: 'Dell latitude 840',
      quantity: 60,
      unit_price: 800,
      total: 48000,
      date: '27 jul 2026',
      status: 'Pending',
    },
    {
      number: 'INV-1003',
      customer: 'Philipo Fedrick',
      product: 'Dell latitude 900',
      quantity: 2,
      unit_price: 800,
      total: 16000,
      date: '27 Jun 2026',
      status: 'Completed',
    },
  ];

  changeView() {
    if (this.viewMode == 'table') {
      this.viewMode = 'form';
      this.buttonLabel = 'close';
    } else {
      this.viewMode = 'table';
      this.buttonLabel = '+ New Sale';
    }
  }
}
