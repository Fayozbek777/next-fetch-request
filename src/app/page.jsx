import Link from "next/link";

async function fetchdata() {
  const res = await fetch("https://jsonplaceholder.typicode.com/comments");
  const result = await res.json();
  return result;
}

export default async function Home() {
  const comments = await fetchdata();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Comments</h1>

      {comments.map((comm) => (
        <div
          key={comm.id}
          className="mb-5 p-4 border border-neutral-300 dark:border-neutral-700 rounded-md bg-[var(--background)] text-[var(--foreground)] shadow-sm"
        >
          <h3 className="text-lg font-medium mb-1">{comm.name}</h3>
          <p className="mb-2 opacity-80">{comm.body}</p>
          <p className="text-sm opacity-70">
            <strong>Email:</strong> {comm.email}
          </p>
        </div>
      ))}
    </div>
  );
}
