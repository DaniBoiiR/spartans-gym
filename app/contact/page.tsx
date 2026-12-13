/* Contact Us Page */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Spartan Gym team.",
};

export default function ContactPage() {
  return (
    /* Tailwind: flex flex-1 flex-col items-center justify-center
       → full-height vertical stack; centers the contact card both horizontally and vertically
       Tailwind: bg-zinc-50 dark:bg-black
       → light page background in light mode, black in dark mode (the app is dark-mode aware)
       Tailwind: font-sans
       → use the sans-serif body font */
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* Tailwind: w-full max-w-2xl px-6 py-24
         → fluid width, capped at 42rem (2xl); generous padding so the card never touches the edges */}
        <main className="w-full max-w-2xl px-6 py-24">
        {/* Tailwind: text-4xl font-bold tracking-tight
           → big, heavy, slightly condensed headline
           Tailwind: text-zinc-900 dark:text-zinc-50
           → near-black headline in light mode, near-white in dark mode */}
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Contact Us
        </h1>

        {/* Tailwind: mt-4 max-w-xl text-lg leading-8
           → space below the heading, widen the line but keep the column readable
           Tailwind: text-zinc-600 dark:text-zinc-400
           → soft gray body text that stays legible on light and dark backgrounds */}
        <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Questions about classes, memberships, or our facilities? Fill out the form
          below and we will get back to you soon.
        </p>

        {/* Tailwind: mt-10 flex flex-col gap-5
           → space above the form; stack the fields vertically with 1.25rem between sections
           NOTE: this form is a static placeholder until a backend (server action or API route) is wired up */}
        <form className="mt-10 flex flex-col gap-5">
          {/* Tailwind: flex flex-col gap-2
              → vertical label/input grouping with 0.5rem between the label and its input */}
          <div className="flex flex-col gap-2">
            {/* Tailwind: text-sm font-medium
                → small, medium-weight label text
                Tailwind: text-zinc-700 dark:text-zinc-300
                → label color tuned for both light and dark mode */}
            <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Full Name
            </label>
            {/* Tailwind: w-full rounded-lg border px-4 py-2
                → full-width field with rounded corners, a border, and breathing room inside
                Tailwind: bg-white dark:bg-zinc-900
                → white input in light mode, dark tile in dark mode
                Tailwind: border-zinc-300 dark:border-zinc-700
                → neutral border tuned for both modes
                Tailwind: text-zinc-900 dark:text-zinc-100
                → readable text color in both modes
                Tailwind: transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-500/20
                → animate the hover/focus state; a faint focus ring that blends in both modes
                Tailwind: outline-none
                → remove the default browser outline (the ring above replaces it) */}
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Jane Doe"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            {/* Tailwind: same treatment as the name field
                → full-width bordered input, white in light mode, dark tile in dark mode
                Tailwind: focus:border-zinc-500 focus:ring-2 focus:ring-zinc-500/20
                → same animated focus state as the name field */}
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jane@example.com"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Message
            </label>
            {/* Tailwind: min-h-32 resize-y py-2
                → extra-tall field that only grows vertically (keeps horizontal flow untouched)
                Same bg/border/focus treatment as the name field */}
            <textarea
              id="message"
              name="message"
              required
              placeholder="Tell us how we can help"
              className="min-h-32 w-full resize-y rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          {/* Tailwind: mt-2 inline-flex items-center justify-center gap-2
              → small top margin; center the button content evenly
              Tailwind: rounded-full bg-zinc-900 px-6 py-3
              → pill shape, near-black fill, generous horizontal padding
              Tailwind: text-sm font-semibold text-white
              → small, semibold, high-contrast white label
              Tailwind: transition hover:bg-zinc-700
              → smooth hover color change
              Tailwind: dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200
              → invert the button in dark mode: white pill, near-black text, soft hover */}
          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Send Message
          </button>
        </form>

        {/* Tailwind: mt-8 text-sm text-zinc-500 dark:text-zinc-400
            → small, low-contrast footer line for the contact shortcut */}
        <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">
          Or email us directly at{" "}
          <a
            href="mailto:hello@spartaggym.com"
            className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-50"
          >
            hello@spartaggym.com
          </a>
        </p>
      </main>
    </div>
  );
}
