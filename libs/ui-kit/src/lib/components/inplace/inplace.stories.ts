import { signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'primeng/api';
import { BapsInplace } from './inplace.component';
import { BapsInputText } from '../form-field/directives/input-text.directive';
import { BapsButton } from '../button/button.component';
import { BapsTable } from '../table/table.component';

const meta: Meta<BapsInplace> = {
  title: 'Components/Molecules/Inplace',
  id: 'components-inplace',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsInplace,
  decorators: [
    moduleMetadata({
      imports: [
        BapsInplace,
        SharedModule,
        FormsModule,
        BapsInputText,
        BapsButton,
        BapsTable,
      ],
    }),
  ],
};
export default meta;
type Story = StoryObj<BapsInplace>;

/** One inplace driven by the Controls panel. */
export const Playground: Story = {
  args: { active: false, closable: true, disabled: false, closeAriaLabel: 'Close' },
  render: (args) => ({
    props: args,
    template: `<baps-inplace
      [active]="active"
      [closable]="closable"
      [disabled]="disabled"
      [closeAriaLabel]="closeAriaLabel"
    >
      <ng-template pTemplate="display">View Content</ng-template>
      <ng-template pTemplate="content">
        <p style="margin:0">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </ng-template>
    </baps-inplace>`,
  }),
};

/** PrimeNG "Basic": text that opens into more text. */
export const Basic: Story = {
  render: () => ({
    template: `<baps-inplace>
      <ng-template pTemplate="display">View Content</ng-template>
      <ng-template pTemplate="content">
        <p style="margin:0">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </ng-template>
    </baps-inplace>`,
  }),
};

/** PrimeNG "Input": click to edit, a button closes it. */
export const Input: Story = {
  render: () => ({
    props: { text: '' },
    template: `<baps-inplace>
      <ng-template pTemplate="display">{{ text || 'Click to Edit' }}</ng-template>
      <ng-template pTemplate="content" let-closeCallback="closeCallback">
        <span style="display:inline-flex;align-items:center;gap:var(--space-2)">
          <input bapsInputText type="text" aria-label="Value" [(ngModel)]="text" autofocus />
          <baps-button icon="pi pi-times" [text]="true" severity="danger" ariaLabel="Close" (click)="closeCallback($event)" />
        </span>
      </ng-template>
    </baps-inplace>`,
  }),
};

/** PrimeNG "Image": a label that opens into a picture. */
export const Image: Story = {
  render: () => ({
    template: `<baps-inplace>
      <ng-template pTemplate="display">
        <span style="display:inline-flex;align-items:center;gap:var(--space-2)"><i class="pi pi-search"></i><span>View Picture</span></span>
      </ng-template>
      <ng-template pTemplate="content">
        <img src="https://primefaces.org/cdn/primeng/images/demo/galleria/galleria5.jpg" alt="Nature" style="display:block;max-width:100%;width:24rem" />
      </ng-template>
    </baps-inplace>`,
  }),
};

const ROWS = [
  {
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    category: 'Accessories',
    quantity: 24,
  },
  {
    code: 'nvklal433',
    name: 'Black Watch',
    category: 'Accessories',
    quantity: 61,
  },
  { code: 'zz21cz3c1', name: 'Blue Band', category: 'Fitness', quantity: 2 },
];

/** PrimeNG "Lazy": load the content only when it opens. */
export const Lazy: Story = {
  render: () => {
    // A signal, because Storybook copies props onto the story component: a
    // plain field written later from a closure never reaches the template.
    const rows = signal<typeof ROWS>([]);
    return {
      props: { rows, load: () => setTimeout(() => rows.set(ROWS), 400) },
      template: `<baps-inplace (activated)="load()">
        <ng-template pTemplate="display">View Data</ng-template>
        <ng-template pTemplate="content">
          <baps-table [value]="rows()">
            <ng-template pTemplate="header"><tr><th>Code</th><th>Name</th><th>Category</th><th>Quantity</th></tr></ng-template>
            <ng-template pTemplate="body" let-row>
              <tr><td>{{ row.code }}</td><td>{{ row.name }}</td><td>{{ row.category }}</td><td>{{ row.quantity }}</td></tr>
            </ng-template>
          </baps-table>
        </ng-template>
      </baps-inplace>`,
    };
  },
};
