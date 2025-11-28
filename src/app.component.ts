
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { WhyChooseUsComponent } from './components/why-choose-us/why-choose-us.component';
import { StatisticsComponent } from './components/statistics/statistics.component';
import { AboutComponent } from './components/about/about.component';
import { ServicesComponent } from './components/services/services.component';
import { IndustriesComponent } from './components/industries/industries.component';
import { JobsComponent } from './components/jobs/jobs.component';
import { ProcessComponent } from './components/process/process.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { FaqComponent } from './components/faq/faq.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    HeaderComponent,
    HeroComponent,
    WhyChooseUsComponent,
    StatisticsComponent,
    AboutComponent,
    ServicesComponent,
    IndustriesComponent,
    JobsComponent,
    ProcessComponent,
    PortfolioComponent,
    TestimonialsComponent,
    FaqComponent,
    ContactComponent,
    FooterComponent
  ]
})
export class AppComponent {}
