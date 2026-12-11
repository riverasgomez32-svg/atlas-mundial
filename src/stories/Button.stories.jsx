import { Button } from '../atoms/Button';

export default {
  title: 'Atoms/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
    },
    disabled: { control: 'boolean' },
    onClick: { action: 'clicked' },
  },
};

export const Primary = {
  args: {
    children: 'Explorar país',
    variant: 'primary',
    disabled: false,
  },
};

export const Secondary = {
  args: {
    children: 'Limpiar filtro',
    variant: 'secondary',
    disabled: false,
  },
};