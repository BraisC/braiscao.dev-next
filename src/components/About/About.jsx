'use client';

import { Element } from 'react-scroll';
import Button from '../Button';
import Section from '../Section';

// `content` is the about.mdx file, compiled on the server (see lib/content.js).
const About = ({ content }) => (
  <Element name="about" id="about">
    <Section title="about" subTitle="In case you want to know me">
      {content}

      <Button href="/cao-gonzalez-brais-cv.pdf" target="_blank" rel="noreferrer">
        Check my CV
      </Button>
    </Section>
  </Element>
);
export default About;
