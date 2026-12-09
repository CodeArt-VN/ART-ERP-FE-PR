import { PR_ProgramVoucherService } from './pr-program-voucher.service';

describe('PR_ProgramVoucherService', () => {
	it('generateVoucher calls GenerateVoucher action', async () => {
		const svc = Object.create(PR_ProgramVoucherService.prototype) as PR_ProgramVoucherService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve(true));
		await svc.generateVoucher({ IDProgram: 3 });
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'GenerateVoucher', { IDProgram: 3 });
	});
});