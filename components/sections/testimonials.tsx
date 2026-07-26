// import { QuotesIcon } from "@phosphor-icons/react/dist/ssr";
// import { SectionHeading } from "@/components/section-heading";
// import { testimonials } from "@/data/content";

// export function Testimonials() {
//   return (
//     <section className="bg-muted/60">
//       <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
//         <SectionHeading eyebrow="Kind words" title="Client Testimonials" className="mb-10" />
//         <div className="grid gap-6 md:grid-cols-3">
//           {testimonials.map((testimonial) => (
//             <figure
//               key={testimonial.id}
//               className="flex flex-col gap-4 rounded-none bg-card p-6 ring-1 ring-border"
//             >
//               <QuotesIcon size={28} weight="fill" className="text-accent" aria-hidden />
//               <blockquote className="flex-1 text-sm leading-relaxed text-foreground/80">
//                 {testimonial.quote}
//               </blockquote>
//               <figcaption>
//                 <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
//                 <p className="text-xs text-foreground/60">{testimonial.role}</p>
//               </figcaption>
//             </figure>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
