"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { sendInquiry, type ContactState } from "./actions";

const studioMessage = `I'd like to rent the studio.

One-time rental or membership:
Preferred date:
Hours:
What I'm using the space for:`;

const initialState: ContactState = { ok: false, message: "" };

export function ContactForm() {
  const topic = useSearchParams().get("topic");
  const studioRental = topic === "studio";
  const [state, formAction, pending] = useActionState(sendInquiry, initialState);

  if (state.ok) {
    return (
      <Reveal delay={90} className="bg-white p-8">
        <h2 className="font-serif text-4xl">Thank you.</h2>
        <p className="mt-4 leading-7 text-stone-600">
          I do my best to respond within 24–48 hours.
        </p>
      </Reveal>
    );
  }

  return (
    <Reveal delay={90}>
      <form
        key={`${state.email ?? ""}:${state.note ?? ""}:${state.message}`}
        action={formAction}
        className="grid gap-5 bg-white p-6 sm:p-8"
      >
        {studioRental ? (
          <p className="text-xs tracking-[0.18em] text-stone-500 uppercase">
            Studio rental inquiry
          </p>
        ) : null}
        <input type="hidden" name="topic" value={studioRental ? "studio" : ""} />
        <div className="hidden" aria-hidden="true">
          <label>
            Company
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-xs tracking-[0.16em] uppercase text-stone-500">
            First name
            <input
              name="firstName"
              required
              defaultValue={state.firstName}
              autoComplete="given-name"
              className="border border-stone-200 px-3 py-3 text-base tracking-normal text-stone-950 normal-case"
            />
          </label>
          <label className="grid gap-2 text-xs tracking-[0.16em] uppercase text-stone-500">
            Last name
            <input
              name="lastName"
              required
              defaultValue={state.lastName}
              autoComplete="family-name"
              className="border border-stone-200 px-3 py-3 text-base tracking-normal text-stone-950 normal-case"
            />
          </label>
        </div>
        <label className="grid gap-2 text-xs tracking-[0.16em] uppercase text-stone-500">
          Email
          <input
            name="email"
            type="email"
            required
            defaultValue={state.email}
            autoComplete="email"
            className="border border-stone-200 px-3 py-3 text-base tracking-normal text-stone-950 normal-case"
          />
        </label>
        <label className="grid gap-2 text-xs tracking-[0.16em] uppercase text-stone-500">
          Message
          <textarea
            name="message"
            required
            rows={6}
            defaultValue={state.note ?? (studioRental ? studioMessage : undefined)}
            className="border border-stone-200 px-3 py-3 text-base tracking-normal text-stone-950 normal-case"
          />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="justify-self-start bg-stone-950 px-6 py-3 text-xs tracking-[0.2em] text-white uppercase disabled:opacity-60"
        >
          {pending ? "Sending" : "Send message"}
        </button>
        {state.message ? (
          <p className="text-sm leading-6 text-stone-600" aria-live="polite">
            {state.message}
          </p>
        ) : null}
      </form>
    </Reveal>
  );
}
