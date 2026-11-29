import React from 'react';
import TestRenderer from 'react-test-renderer';
import { FlameGraph } from '..';

const data = {
  name: 'root',
  value: 5,
  children: [
    { name: 'custom tooltip', value: 1, tooltip: 'Custom tooltip' },
    { name: 'child', value: 3, children: [{ name: 'leaf', value: 2 }] },
  ],
};

describe('FlameGraph', () => {
  it('renders a labeled rect for each visible node', () => {
    const renderer = TestRenderer.create(
      <FlameGraph data={data} height={200} width={400} />
    );
    const titles = renderer.root
      .findAllByType('title')
      .map(node => node.props.children);
    expect(titles).toEqual(
      expect.arrayContaining(['root', 'Custom tooltip', 'child', 'leaf'])
    );
  });
});
