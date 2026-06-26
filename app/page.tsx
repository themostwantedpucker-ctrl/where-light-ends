import DescentScroller from '@/components/DescentScroller';

/**
 * Where Light Ends — Main page
 *
 * A continuous vertical journey through the ocean from the surface
 * to 11,000 meters depth. Server component that renders the client-side
 * descent experience.
 */
export default function Home() {
  return (
    <main className="relative bg-deep-950">
      <DescentScroller />
    </main>
  );
}
