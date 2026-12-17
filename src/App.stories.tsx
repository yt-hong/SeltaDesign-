import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import App from './App';

const meta = {
  component: App,
  tags: ['ai-generated'],
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Interaction: clicking the counter increments the rendered count.
export const CounterIncrements: Story = {
  play: async ({ canvas, userEvent }) => {
    const counter = canvas.getByRole('button', { name: /count is 0/i });
    await userEvent.click(counter);
    await userEvent.click(counter);
    await expect(
      canvas.getByRole('button', { name: /count is 2/i }),
    ).toBeInTheDocument();
  },
};
