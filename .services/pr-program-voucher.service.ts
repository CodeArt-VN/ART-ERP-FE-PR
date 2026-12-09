import { Injectable } from '@angular/core';
import { PR_ProgramVoucherProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PR_ProgramVoucherService extends PR_ProgramVoucherProvider {
	generateVoucher(postDTO: any) {
		return this.runAction('POST', 'GenerateVoucher', postDTO);
	}

	importVoucher(idProgram: number, formData: FormData) {
		return this.commonService.connect('UPLOAD', 'PR/ProgramVoucher/ImportVoucher/' + idProgram, formData).toPromise();
	}
}