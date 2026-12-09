import { Injectable } from '@angular/core';
import { CommonService } from 'src/app/services/core/common.service';

/** CustomAPI on PR/ProgramCondition (no GenCode provider). */
@Injectable({ providedIn: 'root' })
export class PR_ProgramConditionService {
	constructor(public commonService: CommonService) {}

	postCondition(pathApi: string, body: any) {
		return this.commonService.connect('POST', 'PR/ProgramCondition/' + pathApi, body).toPromise();
	}

	getCondition(pathApi: string, query?: any) {
		return this.commonService.connect('GET', 'PR/ProgramCondition/' + pathApi, query).toPromise();
	}
}