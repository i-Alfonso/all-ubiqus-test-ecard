import React from 'react';

import {Menu} from './menu';


export default {
  title: 'Molecules/Menu',
  component: Menu,
};


const Template = (args) => <Menu {...args} />;

export const InlineMenu = Template.bind({});
InlineMenu.args = {
  menuStyle: 'inline',
  backgroundColor: 'null',
};

export const BlockMenu = Template.bind({});
BlockMenu.args = {
  menuStyle: 'block',
  backgroundColor: 'null',
};
