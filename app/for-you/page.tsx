import "../../styles/for-you.css";
import {
  getRecommendedBooks,
  getSelectedBook,
  getSuggestedBooks,
} from "../../lib/books";
import Sidebar from "../../components/books/Sidebar";
import SearchBar from "../../components/books/SearchBar";
import SelectedBook from "../../components/books/SelectedBook";
import BookSection from "../../components/books/BookSection";

export default async function ForYouPage() {
  const [selectedBook, recommendedBooks, suggestedBooks] = await Promise.all([
    getSelectedBook(),
    getRecommendedBooks(),
    getSuggestedBooks(),
  ]);

  return (
    <main className="for-you-page">
      <Sidebar />

      <div className="wrapper">
        <SearchBar />

        <div className="for-you-page__content">
          <SelectedBook book={selectedBook} />

          <BookSection
            title="Recommended For You"
            subTitle="We think you’ll like these"
            books={recommendedBooks}
          />

          <BookSection
            title="Suggested Books"
            subTitle="Browse those books"
            books={suggestedBooks}
          />
        </div>
      </div>
    </main>
  );
}