
import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-faq',
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FaqComponent {
  dataService = inject(DataService);
  faqData = this.dataService.pages().faq;
  activeIndex = signal<number | null>(0);

  toggle(index: number) {
    this.activeIndex.update(current => (current === index ? null : index));
  }
}
