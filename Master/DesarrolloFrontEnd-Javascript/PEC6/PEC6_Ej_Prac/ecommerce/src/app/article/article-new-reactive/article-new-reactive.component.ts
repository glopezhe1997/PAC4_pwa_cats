import { Component, inject } from '@angular/core';
import {AbstractControl, FormBuilder, ValidationErrors, ValidatorFn} from '@angular/forms';
import {Validators} from '@angular/forms';
import { ArticleServiceService } from '../../services/article-service.service';
import { Article } from '../../interface/article';


function NameArticleValidator(): ValidatorFn {
  const prohibitedValues = ["prueba", "test", "mock", "fake"];
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    return prohibitedValues.includes(control.value.toLowerCase()) ? { forbiddenName: true } : null;
  };
}

@Component({
  selector: 'app-article-new-reactive',
  templateUrl: './article-new-reactive.component.html',
  styleUrls: ['./article-new-reactive.component.css']
})
export class ArticleNewReactiveComponent {
  private formBuilder = inject(FormBuilder);
  public submitted: boolean = false;
  public message: string = "";
  public article: Article;


  articleForm = this.formBuilder.group({
    name: ['', [Validators.required, NameArticleValidator()]],
    price: ['', [Validators.required, Validators.min(0.1)]],
    urlImage: ['', [Validators.required, Validators.pattern('https?:\/\/[a-zA-Z0-9]+(\.[a-zA-Z]{2,3})+(\/[^\s]+)*\.(jpg|jpeg|png|gif)')]],
    isOnSale: [false] // No validations
  });

  constructor(private articleService: ArticleServiceService){

  }

 onSubmit(articleForm: any): void {
  this.submitted = true;
  if(articleForm.valid){
    console.log("Data is sumitted properly");
    const formValue = this.articleForm.value;

    const newArticle = {
      // id: Date.now(), // puedes cambiar esto si usas otra forma de ID
      name: formValue.name!,
      imageUrl: formValue.urlImage!,
      price: Number(formValue.price),
      isOnSale: !!formValue.isOnSale,
      // quantityInCart: 1
    };

    this.articleService.create(newArticle as Article).subscribe({
      next: (res: any) => {
        this.message = res.msg;
        // console.log(this.message);
        this.articleForm.reset();
        this.submitted = false;
      },
      error: err => {
        this.message = 'Error: ' + err.message
      },
      complete: () => console.log("completed")
    });
    }else{
    console.log("Data is not sumitted properly");
    this.articleForm.markAllAsTouched();
  }
 }

  get name(){
    return this.articleForm.get('name');
  }

  get price(){
    return this.articleForm.get('price');
  }

  get urlImage(){
    return this.articleForm.get('urlImage');
  }

}
