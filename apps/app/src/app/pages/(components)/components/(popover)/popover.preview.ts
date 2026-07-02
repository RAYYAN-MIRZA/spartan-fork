// import { Component } from '@angular/core';
// import { HlmButtonImports } from '@spartan-ng/helm/button';
// import { HlmInputImports } from '@spartan-ng/helm/input';
// import { HlmLabelImports } from '@spartan-ng/helm/label';
// import { HlmPopoverImports } from '@spartan-ng/helm/popover';

// @Component({
// 	selector: 'spartan-popover-preview',
// 	imports: [HlmPopoverImports, HlmButtonImports, HlmLabelImports, HlmInputImports],
// 	template: `
// 		<hlm-popover sideOffset="5">
// 			<button hlmPopoverTrigger hlmBtn variant="outline">Open Popover</button>
// 			<hlm-popover-content class="grid w-80 gap-4" *hlmPopoverPortal="let ctx">
// 				<div class="space-y-2">
// 					<h4 class="leading-none font-medium">Dimensions</h4>
// 					<p class="text-muted-foreground text-sm">Set the dimensions for the layer.</p>
// 				</div>
// 				<div class="grid gap-2">
// 					<div class="grid grid-cols-3 items-center gap-4">
// 						<label hlmLabel for="width">Width</label>
// 						<input hlmInput id="width" [defaultValue]="'100%'" class="col-span-2 h-8" />
// 					</div>
// 					<div class="grid grid-cols-3 items-center gap-4">
// 						<label hlmLabel for="maxWidth">Max. width</label>
// 						<input hlmInput id="maxWidth" [defaultValue]="'300px'" class="col-span-2 h-8" />
// 					</div>
// 					<div class="grid grid-cols-3 items-center gap-4">
// 						<label hlmLabel for="height">Height</label>
// 						<input hlmInput id="height" [defaultValue]="'25px'" class="col-span-2 h-8" />
// 					</div>
// 					<div class="grid grid-cols-3 items-center gap-4">
// 						<label hlmLabel for="maxHeight">Max. height</label>
// 						<input hlmInput id="maxHeight" [defaultValue]="'none'" class="col-span-2 h-8" />
// 					</div>
// 				</div>
// 			</hlm-popover-content>
// 		</hlm-popover>
// 	`,
// })
// export class PopoverPreview {}

// export const defaultImports = `
// import { HlmPopoverImports } from '@spartan-ng/helm/popover';
// `;

// export const defaultSkeleton = `
// <hlm-popover>
//   <button hlmPopoverTrigger>Open Popover</button>
//   <hlm-popover-content *hlmPopoverPortal="let ctx"></hlm-popover-content>
// </hlm-popover>
// `;

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Added for *ngIf support
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';

@Component({
	selector: 'spartan-popover-preview',
	standalone: true,
	imports: [CommonModule, HlmPopoverImports, HlmButtonImports, HlmLabelImports, HlmInputImports],
	template: `
		<div class="space-y-4 p-10">
			<hlm-popover sideOffset="5" [closePredicate]="keepOpenForNestedOverlays">
				<button hlmPopoverTrigger hlmBtn variant="outline">Open Popover</button>

				<hlm-popover-content class="grid w-80 gap-4" *hlmPopoverPortal="let ctx">
					<div class="space-y-2">
						<h4 class="leading-none font-medium">Dimensions</h4>
						<p class="text-muted-foreground text-sm">Set the dimensions for the layer.</p>
					</div>

					<div class="grid gap-2">
						<div
							class="bg-secondary cursor-pointer rounded border p-2 text-center text-sm font-semibold"
							(click)="toggleNestedDropdown($event)"
						>
							⚙️ Click to Open Custom Dropdown
						</div>

						<div
							*ngIf="isNestedDropdownOpen"
							class="mock-nested-dropdown bg-popover text-popover-foreground space-y-1 rounded border p-2 shadow-md"
						>
							<p class="text-muted-foreground p-1 text-xs">Dropdown Panel (Simulated Sibling Overlay)</p>
							<button hlmBtn variant="ghost" class="h-8 w-full justify-start text-xs" (click)="selectOption($event)">
								Option 1
							</button>
							<button hlmBtn variant="ghost" class="h-8 w-full justify-start text-xs" (click)="selectOption($event)">
								Option 2
							</button>
						</div>

						<div class="mt-2 grid grid-cols-3 items-center gap-4">
							<label hlmLabel for="width">Width</label>
							<input hlmInput id="width" [defaultValue]="'100%'" class="col-span-2 h-8" />
						</div>
					</div>
				</hlm-popover-content>
			</hlm-popover>
		</div>
	`,
})
export class PopoverPreview {
	isNestedDropdownOpen = false;

	toggleNestedDropdown(event: Event) {
		event.stopPropagation();
		this.isNestedDropdownOpen = !this.isNestedDropdownOpen;
	}

	selectOption(event: Event) {
		event.stopPropagation();
		// Closes only the nested dropdown panel
		this.isNestedDropdownOpen = false;
	}

	/**
	 * Your brand new closePredicate fix logic!
	 * Returns false to PREVENT the popover from closing when clicking the nested dropdown.
	 */
	keepOpenForNestedOverlays = (event: Event): boolean => {
		const target = event.target as HTMLElement;

		// If the click happened on or inside our mock dropdown element, prevent popover dismissal
		if (target && target.closest('.mock-nested-dropdown')) {
			console.log('Intercepted by closePredicate: Keeping popover open!');
			return false;
		}
		return true; // Let it close for standard outside clicks
	};
}

export const defaultImports = `
import { HlmPopoverImports } from '@spartan-ng/helm/popover';
`;

export const defaultSkeleton = `
<hlm-popover>
  <button hlmPopoverTrigger>Open Popover</button>
  <hlm-popover-content *hlmPopoverPortal="let ctx"></hlm-popover-content>
</hlm-popover>
`;