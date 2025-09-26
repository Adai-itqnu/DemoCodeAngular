import { Component, OnInit , Input} from '@angular/core';
import { Stock } from '../../model/stock';
import { CommonModule } from '@angular/common';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-stock-item',
  standalone: true,                       
  imports: [NgClass, CommonModule],
  templateUrl: './stock-item.html',
  styleUrls: ['./stock-item.css'],
})
export class StockItem implements OnInit {
  @Input() stocks: Stock[] = [];

  constructor() {}

  ngOnInit(): void {
  }

  toggleFavorite(stock: Stock) {
        console.log("Toggling favorite status");
        stock.favorite = !stock.favorite; 
    }
}
