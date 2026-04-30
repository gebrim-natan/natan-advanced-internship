import { Book } from "../../lib/books";
import BookCard from "./BookCard";

interface BookSectionProps {
  title: string;
  subTitle: string;
  books: Book[];
}

export default function BookSection({
  title,
  subTitle,
  books,
}: BookSectionProps) {
  return (
    <section className="for-you">
      <h2 className="for-you__title">{title}</h2>
      <p className="for-you__sub--title">{subTitle}</p>

      <div className="for-you__recommended--books">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}