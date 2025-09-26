import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StockItem } from './stock/stock-item/stock-item';
import { Stock } from './model/stock';
import { CreateStock } from './create-stock/create-stock';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, StockItem, CreateStock, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  stocks: Stock[] = [new Stock('Apple Inc.', 'AAPL', 150, 145 )]; 

  onStockCreated(newStock: Stock) {
    this.stocks = [...this.stocks, newStock];
  }
}
