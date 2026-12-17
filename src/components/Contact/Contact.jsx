'use client';

import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faTelegram, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faSquareEnvelope } from '@fortawesome/free-solid-svg-icons';

import { Element } from 'react-scroll';
import Section from '../Section';

const Wrapper = styled.div`
  display: flex;
`;

const Icon = styled(FontAwesomeIcon)`
  font-size: 4.5rem;
  transition: all 0.2s ease;
  bottom: 3rem;
  margin: 0rem 1rem;
`;

const Link = styled.a`
  color: var(--color-white);
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;

  &:hover {
    color: var(--color-primary);
    transform: scale(1.1);
  }
`;

const Contact = () => (
  <Element name="contact" id="contact">
    <Section title="contact" subTitle="You can find me at these places">
      <Wrapper>
        <Link
          href="https://t.me/BraisDev"
          target="_blank"
          rel="noreferrer"
          aria-label="Telegram Link"
        >
          <Icon widthAuto icon={faTelegram} />
        </Link>
        <Link
          href="https://github.com/BraisC"
          target="_blank"
          rel="noreferrer"
          aria-label="Github Link"
        >
          <Icon widthAuto icon={faGithub} />
        </Link>
        <Link
          href="https://www.instagram.com/braiscao.dev/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram Link"
        >
          <Icon widthAuto icon={faInstagram} />
        </Link>
        <Link
          href="https://www.linkedin.com/in/brais-cao-gonzalez/?locale=en_US"
          target="_blank"
          rel="noreferrer"
          aria-label="Linkedin Link"
        >
          <Icon widthAuto icon={faLinkedin} />
        </Link>
        <Link
          href="mailto:braiscao.dev@gmail.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Mail Link"
        >
          <Icon widthAuto icon={faSquareEnvelope} />
        </Link>
      </Wrapper>
    </Section>
  </Element>
);
export default Contact;
