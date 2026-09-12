import { PostList } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', padding: 32, fontFamily: 'var(--font-body)' };

const posts = [
  { title: 'Building things with the biome', date: '20 APR' },
  { title: 'Workflow engine, phase 5', date: '17 APR' },
  { title: 'Why I stopped using greys', date: '14 APR' },
  { title: 'A living canvas', date: '11 APR' },
  { title: 'Autonomous AI build notes', date: '07 APR' },
  { title: 'Living typography experiments', date: '02 APR' },
];

/** The full index, newest first. */
export function Default() {
  return <div style={ground}><PostList posts={posts} /></div>;
}

/** Short list, as used in the landing page's Writing section. */
export function Recent() {
  return <div style={ground}><PostList posts={posts.slice(0, 3)} /></div>;
}
