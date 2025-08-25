"use client";
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <div>
        <p>Somtething appended, please try again</p>

        <div>
          <button onClick={reset}>Try again</button>
        </div>
      </div>
    </div>
  );
}
