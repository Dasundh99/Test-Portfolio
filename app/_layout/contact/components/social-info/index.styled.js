'use client';

import { styled } from 'styled-components';

export const ListTitle = styled.h5`
  color: ${({ theme }) => theme?.colors?.muted?.foreground};
  font-size: 9px;
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-block-end: 1rem;
`;
