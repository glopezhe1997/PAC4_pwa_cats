import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Article } from '../../interface/article';
import { ArticleQuantityChange } from '../../interface/article-quantity-change';
@Component({
  selector: 'app-article-item',
  templateUrl: './article-item.component.html',
  styleUrls: ['./article-item.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ArticleItemComponent  {
  // public article: Article;
  @Input() article: Article; // decorate the property with @Input()
  @Output() quantityChange = new EventEmitter<ArticleQuantityChange>();  // Evento de cambio de cantidad

  constructor() {
  }

     increaseQuantityInCart(): void{
      this.quantityChange.emit(
        {
          article: this.article, 
          quantity: 1
        });
      }

    decreaseQuantityInCart(): void{
      console.log(this.article.quantityInCart);
      let actualQuantity = this.article.quantityInCart;

      this.quantityChange.emit(
        {
          article: this.article, 
          quantity: -1
        });
        console.log(this.article.quantityInCart);
    }

        // ngOnInit(): void {  
    //   this.article = {                              
    //     name: 'Fender Standard Tele', 
    //     imageUrl: '../../../assets/img/telecaster.jpg',   
    //     price: 609,
    //     isOnSale: true,
    //     quantityInCart: 1
    //   };
    // }

   
}
