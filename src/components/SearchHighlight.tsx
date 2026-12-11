import { searchHighlights } from '../utils/librarySearch';
import './libraryDisplay.css';

export function SearchHighlight({ text, query }: { text: string; query: string }) {
  return <>{searchHighlights(text, query).map((part, index) => part.match
    ? <mark className="library-match" key={index}>{part.text}</mark>
    : part.text)}</>;
}
