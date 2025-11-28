
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-process',
  imports: [CommonModule],
  templateUrl: './process.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProcessComponent {
  dataService = inject(DataService);
  processData = this.dataService.pages().process;
}
