import { splitQuote } from '@deck/shared';

/** A sent message, with the line it answers set apart. */
export function QuotedText({ text }: { text: string }) {
  const { quote, body } = splitQuote(text);
  return (
    <>
      {quote !== null && <blockquote className="message-quote">{quote}</blockquote>}
      <p className="user-text">{body}</p>
    </>
  );
}
