export default function ReviewCard({ review }) {
  const numericRating = Number(review?.rating);
  const safeRating = Number.isFinite(numericRating)
    ? Math.max(1, Math.min(5, Math.round(numericRating)))
    : 5;
  const stars = "★".repeat(safeRating);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900">
          {review?.name || "Happy Client"}
        </h3>
        <p className="text-amber-500" aria-label={`${safeRating} star rating`}>
          {stars}
        </p>
      </div>

      <p className="text-sm leading-6 text-slate-600">
        {review?.comment || "Great service and very professional team."}
      </p>
    </article>
  );
}
