import React from 'react';

import { Button } from './Button';


export default {
  title: 'Atoms/Button',
  component: Button,

  argTypes: {
    backgroundColor: { control: 'color' },
    imageURL: {control: 'text'},
    id:{control: 'text'},
  },
};


const Template = (args) => <Button {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  buttonType: 'primary',
  label: 'Button',
};

export const Light = Template.bind({});
Light.args = {
  buttonType: 'light',
  label: 'Button',
};

export const Dark = Template.bind({});
Dark.args = {
  buttonType: 'dark',
  label: 'Button'
}


export const Icon = Template.bind({});
Icon.args = {
  buttonType: 'icon',
  label: '',
}

export const CTA = Template.bind({});
CTA.args = {
  buttonType: 'cta',
  label: 'Get a free account now!',
}
