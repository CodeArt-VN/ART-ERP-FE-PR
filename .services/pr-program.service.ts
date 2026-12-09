import { Injectable } from '@angular/core';
import { PR_ProgramProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PR_ProgramService extends PR_ProgramProvider {
	changeStatus(postDTO: { Ids: number[]; Status: any }) {
		return this.runAction('POST', 'ChangeStatus/', postDTO);
	}

	countPartner(programId: number) {
		return this.runAction('GET', 'CountPartner/' + programId);
	}

	countItem(programId: number) {
		return this.runAction('GET', 'CountItem/' + programId);
	}

	copyProgram(selectedIds: number[]) {
		return this.runAction('POST', 'CopyProgram/', selectedIds);
	}

	deleteVoucher(body: { IDProgram: number; IDSaleOrder: number; IDDeduction?: number }) {
		return this.runAction('POST', 'DeleteVoucher/', body);
	}

	checkVoucher(postDTO: any) {
		return this.runAction('POST', 'CheckVoucher', postDTO);
	}

	useVoucher(postDTO: any) {
		return this.runAction('POST', 'UseVoucher', postDTO);
	}
}