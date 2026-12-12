import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConditionComponent } from './condition.component';
import { ShareModule } from '../../../share.module';

@NgModule({
	declarations: [ConditionComponent],
	exports: [ConditionComponent],
	imports: [CommonModule, FormsModule, IonicModule, ReactiveFormsModule, ShareModule],
})
export class ConditionModule {}
