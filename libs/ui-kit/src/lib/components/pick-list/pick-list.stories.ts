import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { SharedModule } from 'primeng/api';
import { BapsPickList } from './pick-list.component';

const meta: Meta<BapsPickList> = {
  title: 'Components/Molecules/PickList',
  id: 'components-picklist',
  tags: ['ds:mybky', 'ds:sampark'],
  component: BapsPickList,
  argTypes: {
    // The toolbar's Design-system toggle drives brand through the page scope.
    brand: { control: false },
  },
  decorators: [moduleMetadata({ imports: [BapsPickList, SharedModule] })],
};
export default meta;
type Story = StoryObj;

const KARYAKARS = () => [
  { id: 1, name: 'Hari Patel', center: 'Robbinsville' },
  { id: 2, name: 'Mira Shah', center: 'Edison' },
  { id: 3, name: 'Dev Joshi', center: 'Atlanta' },
  { id: 4, name: 'Asha Desai', center: 'Chicago' },
  { id: 5, name: 'Nilesh Rao', center: 'Houston' },
  { id: 6, name: 'Kavya Mehta', center: 'Toronto' },
];
const item = `<ng-template pTemplate="item" let-k>
  <div style="display:flex;justify-content:space-between;gap:var(--space-3);width:100%">
    <span>{{ k.name }}</span><span style="color:var(--p-text-muted-color)">{{ k.center }}</span>
  </div>
</ng-template>`;
const props = () => ({ source: KARYAKARS(), target: [] as unknown[], names: (l: { name: string }[]) => l.map((x) => x.name).join(', ') || 'none' });
const out = `<code style="display:block;margin-top:var(--space-3)">assigned: {{ names(target) }}</code>`;

/** PrimeNG "Basic": move people across with the middle buttons, or drag them. */
export const Basic: Story = {
  args: {
    sourceHeader: 'Available',
    targetHeader: 'Assigned',
    dragdrop: true,
    showSourceControls: true,
    showTargetControls: true,
    stripedRows: false,
    metaKeySelection: false,
    disabled: false,
  },
  render: (args) => ({
    // The lists are story data, not controls: a control edit re-renders and resets them.
    props: { ...args, ...props() },
    template: `<baps-picklist [(source)]="source" [(target)]="target" dataKey="id" [dragdrop]="dragdrop"
      [sourceHeader]="sourceHeader" [targetHeader]="targetHeader" [showSourceControls]="showSourceControls"
      [showTargetControls]="showTargetControls" [stripedRows]="stripedRows" [metaKeySelection]="metaKeySelection"
      [disabled]="disabled" [responsive]="true" breakpoint="900px">${item}</baps-picklist>${out}`,
  }),
  parameters: {
    controls: {
      include: ['sourceHeader', 'targetHeader', 'dragdrop', 'showSourceControls', 'showTargetControls', 'stripedRows', 'metaKeySelection', 'disabled'],
    },
  },
};

/**
 * A seva coordinator fills the parking team for Sunday sabha: two people are
 * already on it, the rest are searched by name and moved or dragged across.
 */
export const Example: Story = {
  render: () => ({
    props: { source: KARYAKARS().slice(2), target: KARYAKARS().slice(0, 2) },
    template: `<baps-picklist [(source)]="source" [(target)]="target" dataKey="id" filterBy="name" [dragdrop]="true"
      sourceHeader="Available volunteers" targetHeader="Parking seva" sourceFilterPlaceholder="Search by name"
      targetFilterPlaceholder="Search by name" [showSourceControls]="false" [showTargetControls]="false">${item}</baps-picklist>`,
  }),
};

/** PrimeNG "Filter": search each list by name. */
export const Filter: Story = {
  render: () => ({
    props: props(),
    template: `<baps-picklist [(source)]="source" [(target)]="target" dataKey="id" filterBy="name"
      sourceFilterPlaceholder="Search available" targetFilterPlaceholder="Search assigned"
      sourceHeader="Available" targetHeader="Assigned" [showSourceControls]="false" [showTargetControls]="false">${item}</baps-picklist>`,
  }),
};
