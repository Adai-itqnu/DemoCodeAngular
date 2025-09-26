import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { CommonModule } from '@angular/common'; 
import { Stock } from '../model/stock';

@Component({
  selector: 'create-stock',
  standalone: true, 
  templateUrl: './create-stock.html',
  styleUrls: ['./create-stock.css'],
  imports: [FormsModule, NgClass, CommonModule]
})
export class CreateStock {
  public stock: Stock = new Stock('', '', 0, 0); 

  exchanges: string[] = ['NASDAQ', 'NYSE', 'HOSE', 'HNX']; 
  exchange = '';  
  priceTouched = false;
  confirmed = false; 
  oldCode = this.stock.code;  

  @Output() stockCreated = new EventEmitter<Stock>();

  onPriceBlur() {
    this.priceTouched = true;
  }

  get isCodeChanged(): boolean {
    return this.stock.code !== this.oldCode;
  }

  get isNameValid(): boolean {
    return this.stock.name.length >= 3;
  }

  onCreate() {
    if (this.isNameValid && this.stock.code && this.stock.price > 0 && this.exchange && this.confirmed) {
      const newStock = new Stock(
        this.stock.name,
        this.stock.code,
        this.stock.price,
        this.stock.previousPrice
      );
      
      this.stockCreated.emit(newStock);
      
      // reset form
      this.stock = new Stock('', '', 0, 0);
      this.oldCode = '';
      this.exchange = '';
      this.priceTouched = false;
      this.confirmed = false;
    }
  }
}
