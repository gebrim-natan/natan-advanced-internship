import Link from "next/link";
import { HiOutlineLightBulb, HiOutlineStar } from "react-icons/hi";
import { Book } from "../../lib/books";
import BookPill from "./BookPill";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link href={`/book/${book.id}`} className="for-you__recommended--books-link">
      <BookPill subscriptionRequired={book.subscriptionRequired} />

      <figure className="recommended__book--img-mask">
        <img
          className="recommended__book--img"
          src={book.imageLink}
          alt={book.title}
        />
      </figure>

      <div className="recommended__book--title">{book.title}</div>
      <div className="recommended__book--author">{book.author}</div>
      <div className="recommended__book--sub-title">{book.subTitle}</div>

      <div className="recommended__book--details-wrapper">
        <div className="recommended__book--details">
          <span className="recommended__book--details-icon">
            <HiOutlineLightBulb />
          </span>
          <span>{book.keyIdeas} ideas</span>
        </div>

        <div className="recommended__book--details">
          <span className="recommended__book--details-icon">
            <HiOutlineStar />
          </span>
          <span>{book.averageRating}</span>
        </div>
      </div>
    </Link>
  );
}