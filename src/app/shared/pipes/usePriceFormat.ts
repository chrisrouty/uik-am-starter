import { Pipe, PipeTransform } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Pipe({
  name: 'usePriceFormat',
  standalone: true,
})
export class UsePriceFormat implements PipeTransform {

  private decimalPipe = new DecimalPipe('fr-FR');

  transform(
    value: number | string | null | undefined
  ): string {
    if (value === null || value === undefined || value === '') return '';

    const num = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(num)) return '';

    return this.decimalPipe.transform(num, '1.2-2', 'fr-FR') ?? '';
  }
}
