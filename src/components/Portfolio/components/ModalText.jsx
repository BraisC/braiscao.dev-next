'use client';

import styled from 'styled-components';

const ModalText = styled.div`
  font-size: 1.5rem;
  font-weight: 500;
  text-align: justify;
  padding: 2rem 3rem;

  & p {
    margin-bottom: 2rem;
  }

  & span {
    color: var(--color-primary);
  }
`;

export default ModalText;
