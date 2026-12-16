import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'chip',
})
export class ChipPipe implements PipeTransform {
  transform(chip: string): string {
    const zonderSpaties = chip.replace(/\s+/g, '');
    const metSpaties = zonderSpaties.replace(/^(\d{3})(\d{4})(\d{4})(\d{4})$/, '$1 $2 $3 $4');

    return metSpaties;
  }
}
