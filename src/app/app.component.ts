import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpService } from './service/http.service';
import { Item } from './interface/item';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  private httpService = inject(HttpService);
  private _items = signal<Item[]>([]);
  items = this._items.asReadonly();
  newItemName = '';

 ngOnInit():void{
    this.httpService.getData().subscribe({
      next: (data) => {this._items.set(data)},
      error: (err) => {
        console.error('Error:', err);
        this._items.set([]);
      }
    })
  }

  totalItems = computed(() => this.items().length);
  completedCount = computed(() => this.items().filter(i => i.completed).length);
  activeCount = computed(() => this.totalItems() - this.completedCount());

  removeItem(id: number) {
    this._items.update(items => items.filter(item => item.id != id))
  }

  clearCompleted() {
    this._items.update(items => items.filter(item => !item.completed));
  }

  addItem(){
    const name = this.newItemName.trim();

     if (!name) return;

    const ids = this.items().map(i => i.id);
    const nextId = ids.length ? Math.max(...ids) + 1 : 1;

    this._items.update(items => [
      ...items,
      { id: nextId, name, completed: false }
    ]);

    this.newItemName = '';
  }

  updateItem(updatedItem: Item) {
    this._items.update(items =>
      items.map(item =>
        item.id === updatedItem.id ? { ...item, completed: updatedItem.completed } : item
      )
    );
  }


}
