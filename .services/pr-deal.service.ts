import { Injectable } from '@angular/core';
import { PR_DealProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PR_DealService extends PR_DealProvider {
	changeStatus(postDTO: { Ids: number[]; Status: any }) {
		return this.runAction('POST', 'ChangeStatus/', postDTO);
	}
}