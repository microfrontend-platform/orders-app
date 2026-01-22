import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Sifarişlər</h2>
      <div class="stats">
        <div class="stat-card">
          <h3>{{orders.length}}</h3>
          <p>Cəmi Sifariş</p>
        </div>
        <div class="stat-card">
          <h3>{{getTotalAmount()}} AZN</h3>
          <p>Ümumi Məbləğ</p>
        </div>
        <div class="stat-card">
          <h3>{{getCompletedCount()}}</h3>
          <p>Tamamlanıb</p>
        </div>
      </div>
      <div class="orders-list">
        <div class="order-card" *ngFor="let order of orders">
          <div class="order-header">
            <div>
              <h3>Sifariş #{{order.id}}</h3>
              <p class="date">{{order.date}}</p>
            </div>
            <span class="status" [class]="'status-' + getStatusClass(order.status)">
              {{order.status}}
            </span>
          </div>
          <div class="order-body">
            <div class="info-row">
              <span class="label">Müştəri:</span>
              <span class="value">{{order.customer}}</span>
            </div>
            <div class="info-row">
              <span class="label">Məhsul:</span>
              <span class="value">{{order.product}}</span>
            </div>
            <div class="info-row">
              <span class="label">Məbləğ:</span>
              <span class="value amount">{{order.amount}} AZN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      background-color: #e8f5e9;
      min-height: 100vh;
    }
    h2 {
      color: #2c3e50;
      margin-bottom: 20px;
      font-size: 28px;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }
    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      text-align: center;
    }
    .stat-card h3 {
      color: #27ae60;
      font-size: 32px;
      margin: 0 0 10px 0;
    }
    .stat-card p {
      color: #7f8c8d;
      margin: 0;
    }
    .orders-list {
      display: grid;
      gap: 15px;
    }
    .order-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      overflow: hidden;
      transition: transform 0.2s;
    }
    .order-card:hover {
      transform: translateX(5px);
    }
    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      background: #f8f9fa;
      border-bottom: 2px solid #e9ecef;
    }
    .order-header h3 {
      color: #27ae60;
      margin: 0 0 5px 0;
      font-size: 20px;
    }
    .date {
      color: #7f8c8d;
      margin: 0;
      font-size: 14px;
    }
    .status {
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
    }
    .status-completed {
      background: #27ae60;
      color: white;
    }
    .status-pending {
      background: #f39c12;
      color: white;
    }
    .status-processing {
      background: #3498db;
      color: white;
    }
    .order-body {
      padding: 20px;
    }
    .info-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .info-row:last-child {
      margin-bottom: 0;
    }
    .label {
      color: #7f8c8d;
      font-weight: 500;
    }
    .value {
      color: #2c3e50;
      font-weight: 600;
    }
    .amount {
      color: #27ae60;
      font-size: 18px;
    }
  `]
})
export class OrderList {
  orders = [
    { id: 1001, customer: 'Əli Məmmədov', product: 'Laptop HP', amount: 1500, status: 'Tamamlandı', date: '15.01.2026' },
    { id: 1002, customer: 'Leyla Həsənova', product: 'iPhone 15', amount: 2800, status: 'Gözləyir', date: '14.01.2026' },
    { id: 1003, customer: 'Rəşad Quliyev', product: 'iPad Pro', amount: 1200, status: 'Tamamlandı', date: '13.01.2026' },
    { id: 1004, customer: 'Nigar Əliyeva', product: 'AirPods Pro', amount: 450, status: 'İşlənir', date: '12.01.2026' },
    { id: 1005, customer: 'Cavid Həsənov', product: 'MacBook Pro', amount: 3500, status: 'Tamamlandı', date: '11.01.2026' }
  ];

  getTotalAmount(): number {
    return this.orders.reduce((sum, order) => sum + order.amount, 0);
  }

  getCompletedCount(): number {
    return this.orders.filter(o => o.status === 'Tamamlandı').length;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Tamamlandı': return 'completed';
      case 'Gözləyir': return 'pending';
      case 'İşlənir': return 'processing';
      default: return 'pending';
    }
  }
}