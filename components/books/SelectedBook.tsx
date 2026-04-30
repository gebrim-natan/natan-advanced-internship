import Link from "next/link";
import { HiPlay } from "react-icons/hi";
import { Book } from "../../lib/books";

interface SelectedBookProps {
  book: Book;
}

export default function SelectedBook({ book }: SelectedBookProps) {
  return (
    <section className="for-you">
      <h2 className="for-you__title">Selected just for you</h2>

      <Link href={`/book/${book.id}`} className="selected__book">
        <div className="selected__book--sub-title">{book.subTitle}</div>

        <div className="selected__book--line" />

        <div className="selected__book--content">
          <figure className="selected__img--mask">
            <img className="selected__img" src={book.imageLink} alt={book.title} />
          </figure>

          <div className="selected__book--text">
            <div className="selected__book--title">{book.title}</div>
            <div className="selected__book--author">{book.author}</div>

            <div className="selected__book--duration-wrapper">
              <div className="selected__book--icon">
                <HiPlay />
              </div>
              <div className="selected__book--duration">Read now</div>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}