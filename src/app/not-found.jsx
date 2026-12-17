import Button from '@/components/Button';

export const metadata = {
  title: '404: Not found',
};

export default function NotFound() {
  return (
    <>
      <h1 style={{ paddingTop: '10rem' }}>404: Not Found</h1>
      <p style={{ fontSize: '1.6rem', margin: '2rem 0 4rem' }}>
        You just hit a route that doesn&#39;t exist... the sadness.
      </p>
      <Button href="/">Go back home</Button>
    </>
  );
}
