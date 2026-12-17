'use client';

import { Element } from 'react-scroll';
import Section from '../Section';
import ItemList from './components/ItemList';

const Portfolio = ({ projects }) => (
  <Element name="portfolio" id="portfolio">
    <Section title="portfolio" subTitle="Check out my latest work">
      <ItemList projects={projects} />
    </Section>
  </Element>
);
export default Portfolio;
