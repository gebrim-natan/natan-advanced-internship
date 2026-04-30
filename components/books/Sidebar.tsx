"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  HiOutlineHome,
  HiOutlineBookmark,
  HiOutlinePencilAlt,
  HiOutlineSearch,
  HiOutlineCog,
  HiOutlineQuestionMarkCircle,
  HiOutlineLogout,
} from "react-icons/hi";
import { auth } from "../../lib/firebase";

export default function Sidebar() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
    router.refresh();
  };

  return (
    <aside className="sidebar">
      <Link href="/" className="sidebar__logo">
        <img src="/assets/logo.png" alt="Summarist" />
      </Link>

      <div className="sidebar__wrapper">
        <div className="sidebar__top">
          <Link href="/for-you" className="sidebar__link--wrapper">
            <div className="sidebar__link--line active--tab" />
            <div className="sidebar__icon--wrapper">
              <HiOutlineHome />
            </div>
            <div className="sidebar__link">For you</div>
          </Link>

          <div className="sidebar__link--wrapper sidebar__link--not-allowed">
            <div className="sidebar__link--line" />
            <div className="sidebar__icon--wrapper">
              <HiOutlineBookmark />
            </div>
            <div className="sidebar__link">My Library</div>
          </div>

          <div className="sidebar__link--wrapper sidebar__link--not-allowed">
            <div className="sidebar__link--line" />
            <div className="sidebar__icon--wrapper">
              <HiOutlinePencilAlt />
            </div>
            <div className="sidebar__link">Highlights</div>
          </div>

          <div className="sidebar__link--wrapper sidebar__link--not-allowed">
            <div className="sidebar__link--line" />
            <div className="sidebar__icon--wrapper">
              <HiOutlineSearch />
            </div>
            <div className="sidebar__link">Search</div>
          </div>
        </div>

        <div>
          <div className="sidebar__link--wrapper sidebar__link--not-allowed">
            <div className="sidebar__link--line" />
            <div className="sidebar__icon--wrapper">
              <HiOutlineCog />
            </div>
            <div className="sidebar__link">Settings</div>
          </div>

          <div className="sidebar__link--wrapper sidebar__link--not-allowed">
            <div className="sidebar__link--line" />
            <div className="sidebar__icon--wrapper">
              <HiOutlineQuestionMarkCircle />
            </div>
            <div className="sidebar__link">Help & Support</div>
          </div>

          <button
            type="button"
            className="sidebar__link--wrapper sidebar__link--button"
            onClick={handleLogout}
          >
            <div className="sidebar__link--line" />
            <div className="sidebar__icon--wrapper">
              <HiOutlineLogout />
            </div>
            <div className="sidebar__link">Logout</div>
          </button>
        </div>
      </div>
    </aside>
  );
}