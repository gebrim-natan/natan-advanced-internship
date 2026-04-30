import { HiOutlineSearch } from "react-icons/hi";

export default function SearchBar() {
  return (
    <div className="search__background">
      <div className="search__wrapper">
        <div className="search__content">
          <div className="search">
            <div className="search__input--wrapper">
              <input
                className="search__input"
                type="text"
                placeholder="Search for books"
              />
              <div className="search__icon">
                <HiOutlineSearch />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}