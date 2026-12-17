'use client';

import styled from 'styled-components';
import Item from './Item';

const Wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
`;

const ItemList = ({ projects }) => (
  <Wrapper>
    {projects.map((project) => (
      <Item key={project.slug} data={project} />
    ))}
  </Wrapper>
);

export default ItemList;
