import type { OverlayRef } from '@angular/cdk/overlay';
import { Injector } from '@angular/core';
import type { BrnOverlayOptions } from './brn-overlay-options';
import { BrnOverlayRef } from './brn-overlay-ref';

const baseOptions = (): BrnOverlayOptions => ({
	attachPositions: [],
	attachTo: null,
	autoFocus: false,
	backdropClass: [],
	closeOnOutsidePointerEvents: true,
	disableClose: false,
	hasBackdrop: false,
	id: 'test-overlay',
	panelClass: [],
	positionStrategy: null,
	role: 'dialog',
	scrollStrategy: null,
});

const createRef = (options: Partial<BrnOverlayOptions> = {}) => {
	const overlayRef = {
		overlayElement: document.createElement('div'),
		backdropElement: null,
		removePanelClass: vi.fn(),
		addPanelClass: vi.fn(),
		dispose: vi.fn(),
	} as unknown as OverlayRef;

	const ref = new BrnOverlayRef(
		overlayRef,
		Injector.create({ providers: [] }),
		1,
		{ ...baseOptions(), ...options },
		vi.fn(),
	);
	return ref;
};

describe('BrnOverlayRef.dismiss closePredicate', () => {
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
