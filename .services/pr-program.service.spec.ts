import { PR_ProgramService } from './pr-program.service';

describe('PR_ProgramService', () => {
	it('changeStatus posts ChangeStatus', async () => {
		const svc = Object.create(PR_ProgramService.prototype) as PR_ProgramService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve(true));

		await svc.changeStatus({ Ids: [1], Status: 'Active' });

		expect(svc.runAction).toHaveBeenCalledWith('POST', 'ChangeStatus/', { Ids: [1], Status: 'Active' });
	});

	it('copyProgram posts CopyProgram', async () => {
		const svc = Object.create(PR_ProgramService.prototype) as PR_ProgramService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve(true));

		await svc.copyProgram([1, 2]);

		expect(svc.runAction).toHaveBeenCalledWith('POST', 'CopyProgram/', [1, 2]);
	});
});