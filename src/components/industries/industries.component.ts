
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-industries',
  imports: [CommonModule],
  templateUrl: './industries.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IndustriesComponent {
  dataService = inject(DataService);
  industriesData = this.dataService.pages().industries;
}
