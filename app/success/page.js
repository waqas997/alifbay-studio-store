"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

function SuccessInner() {
  const params = useSearchParams();
  const [state, setState] = useState(null);

  useEffect(() => {
    const id = params.get("session_id");
    if (!id) return setState({ paid: false });
    fetch(`/api/verify?session_id=${id}`)
      .then((r) => r.json())
      .then(setState)
      .catch(() => setState({ paid: false }));
  }, [params]);

  return (
    <main className="center">
      {!state ? (
        <p>Payment check ho raha hai…</p>
      ) : state.paid ? (
        <>
          <div className="eyebrow">Payment Complete</div>
          <h2>JazakAllah khairan! 🎉</h2>
          <p>
            Aap ki khareedari mukammal ho gayi{state.title ? `: ${state.title}` : ""}.
            {state.fileUrl
              ? " Neeche button se apni PDF download kar lein."
              : " Download link aap ko email par bheja jayega."}
          </p>
          {state.fileUrl && (
            <a className="btn gold" href={state.fileUrl} target="_blank" rel="noreferrer">
              Download PDF
            </a>
          )}
          <p><a href="/#shop">← Aur books dekhein</a></p>
        </>
      ) : (
        <>
          <h2>Payment confirm nahi hua</h2>
          <p>Agar paisay kat gaye hain to thodi der baad ye page dobara kholein, warna shop se dobara try karein.</p>
          <a className="btn" href="/#shop">Back to Shop</a>
        </>
      )}
    </main>
  );
}

export default function Success() {
  return (
    <Suspense fallback={<main className="center"><p>Loading…</p></main>}>
      <SuccessInner />
    </Suspense>
  );
}
