export interface Book {
  id: string;
  author: string;
  title: string;
  subTitle: string;
  imageLink: string;
  audioLink: string;
  totalRating: number;
  averageRating: number;
  keyIdeas: number;
  type: string;
  status: string;
  subscriptionRequired: boolean;
  summary: string;
  tags: string[];
  bookDescription: string;
  authorDescription: string;
}

const BASE_URL = "https://us-central1-summaristt.cloudfunctions.net";

async function fetchBooks<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch books.");
  }

  return response.json();
}

export async function getSelectedBook(): Promise<Book> {
  const data = await fetchBooks<Book | Book[]>(
    `${BASE_URL}/getBooks?status=selected`
  );

  if (Array.isArray(data)) {
    return data[0];
  }

  return data;
}

export async function getRecommendedBooks() {
  return fetchBooks<Book[]>(`${BASE_URL}/getBooks?status=recommended`);
}

export async function getSuggestedBooks() {
  return fetchBooks<Book[]>(`${BASE_URL}/getBooks?status=suggested`);
}