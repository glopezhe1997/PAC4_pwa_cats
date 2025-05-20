import { Component, inject } from '@angular/core';
import {AbstractControl, FormBuilder, ValidationErrors, ValidatorFn} from '@angular/forms';
import {Validators} from '@angular/forms';
import { ArticleServiceService } from '../../services/article-service.service';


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

  articleForm = this.formBuilder.group({
    name: ['', [Validators.required, NameArticleValidator()]],
    price: ['', [Validators.required, Validators.min(0.1)]],
    urlImage: ['', [Validators.required, Validators.pattern('https?:\/\/[a-zA-Z0-9]+(\.[a-zA-Z]{2,3})+(\/[^\s]+)*\.(jpg|jpeg|png|gif)')]],
    isOnSale: [''] // No validations
  });

 onSubmit(articleForm: any): void {
  this.submitted = true;
  if(articleForm.valid){
    console.log("Data is sumitted properly");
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
