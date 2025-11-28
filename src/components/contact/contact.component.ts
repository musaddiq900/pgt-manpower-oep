
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
  dataService = inject(DataService);
  contactData = this.dataService.pages().contact;
  private sanitizer = inject(DomSanitizer);
  mapUrl: SafeResourceUrl;

  constructor() {
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.contactData.map_embed_url);
  }
}
