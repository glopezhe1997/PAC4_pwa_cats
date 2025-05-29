import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'defaultImageUrl'
})
export class DefaultImageUrlPipe implements PipeTransform {

  transform(url: string): string  {
    if(!url || url.trim() === ''){
      return 'assets/images/defaulImage.webp';
    }else{
      return url;
    }
  }

}
