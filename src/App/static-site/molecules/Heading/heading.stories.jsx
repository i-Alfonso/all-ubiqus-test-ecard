import React from 'react';

import {Heading} from './heading';


export default {
  title: 'Molecules/Heading',
  component: Heading,

  argTypes:{
    headerText: {control: "text"},
    paragraphText: {control: "text"},
  }
};


const Template = (args) => <Heading {...args} />;

export const Default = Template.bind({});
Default.args = {

}
