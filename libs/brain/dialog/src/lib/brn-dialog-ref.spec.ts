import type { DialogRef } from '@angular/cdk/dialog';
import type { OverlayRef } from '@angular/cdk/overlay';
import { Injector } from '@angular/core';
import type { BrnDialogOptions } from './brn-dialog-options';
import { BrnDialogRef } from './brn-dialog-ref';

const baseOptions = (): BrnDialogOptions => ({
	ariaDescribedBy: null,
	ariaLabel: null,
	ariaLabelledBy: null,
	ariaModal: true,
	attachPositions: [],
	attachTo: null,
	autoFocus: false,
	backdropClass: [],
	closeOnOutsidePointerEvents: true,
	disableClose: false,
	hasBackdrop: true,
	id: 'test-dialog',
	panelClass: [],
	positionStrategy: null,
	restoreFocus: true,
	role: 'dialog',
	scrollStrategy: null,
});

const createRef = (options: Partial<BrnDialogOptions> = {}) => {
	const overlayRef = {
		overlayElement: document.createElement('div'),
		backdropElement: null,
	} as unknown as OverlayRef;

	const cdkDialogRef = {
		overlayRef,
		removePanelClass: vi.fn(),
		addPanelClass: vi.fn(),
		close: vi.fn(),
		closed: { subscribe: vi.fn() },
	} as unknown as DialogRef;

	return new BrnDialogRef(cdkDialogRef, Injector.create({ providers: [] }), 1, { ...baseOptions(), ...options });
};

describe('BrnDialogRef.dismiss closePredicate', () => {
	it('does not dismiss when closePredicate returns false for an outside event', () => {
		const ref = createRef({
			closePredicate: () => false,
		});

		expect(ref.dismiss('outside', new Event('click'))).toBe(false);
		expect(ref.open).toBe(true);
	});

	it('dismisses when closePredicate returns true for an outside event', () => {
		const ref = createRef({
			closePredicate: () => true,
		});

		expect(ref.dismiss('outside', new Event('click'))).toBe(true);
		expect(ref.open).toBe(false);
	});

	it('dismisses when closePredicate is omitted', () => {
		const ref = createRef();

		expect(ref.dismiss('outside', new Event('click'))).toBe(true);
		expect(ref.open).toBe(false);
	});
});
