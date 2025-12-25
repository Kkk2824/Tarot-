import { Routes } from '@angular/router';
import { TarotSelectorComponent } from './tarot-selector/tarot-selector.component';

export const routes: Routes = [
  { path: '', component: TarotSelectorComponent },
  { path: '**', redirectTo: '' }
];

