"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export default function BlogsPage() {
  return (
    <div className="relative w-full bg-brand-light min-h-screen pb-20">
      <PageHero
        badge="Blog"
        title="Protect Your Home from"
        titleHighlight="Unwanted Damage & Costly Repairs"
        subtitle="There is no place like Home – It is our Heavenly Nest."
        breadcrumbs={[{ label: "Blogs" }]}
      />

      <article className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-white border border-brand-border/30 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm flex flex-col gap-6 text-sm sm:text-base text-brand-text leading-relaxed font-light">
          {/* Featured Image 1 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image
              src="/images/blogs/image1.jpeg"
              alt="Protect Your Home from Unwanted Damage & Costly Repairs"
              width={1200}
              height={700}
              className="w-full h-auto max-h-[480px] object-cover"
              priority
              unoptimized
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-brand-muted font-semibold">
            <Calendar className="h-4 w-4 text-secondary" />
            <span>April 2, 2026</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-primary leading-tight">
            Protect Your Home from Unwanted Damage &amp; Costly Repairs
          </h2>

          <p className="font-semibold text-primary">
            There is no place like Home – It is our Heavenly Nest.
          </p>

          <p>
            Houses are prone to damages. But you can avoid untimely repairs if you are a bit watchful. Read this article to know which damages to be careful about.
          </p>

          <p>
            &ldquo;Home is not a place… It is a feeling&rdquo; There is something very comforting about the place we call home. It is the place where we and our family weave memories to cherish for life. However, before we turn our house into a home, several things need to be taken care of; since a house is one of the biggest investments we make in our lifetime and would not allow any of its unwanted element to become a nightmare.
          </p>

          <p>
            Your dream house has to be safe, sound, and secure. Therefore, it becomes crucial to consider the underlying problems that can lead to unwanted damage and repairs, ultimately burning a hole in your pocket.
          </p>

          {/* Section 1 */}
          <h2 className="text-xl sm:text-2xl font-extrabold font-display text-primary pt-4 border-t border-brand-border/40">
            Damages and Their Causes
          </h2>

          <p>Here are a few of the unwanted damages that we must check for immediate repair:</p>

          {/* 1 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image2.jpeg" alt="Cracks on walls and ceiling" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-base sm:text-lg font-bold text-primary font-display">
              1. Cracks on walls and ceiling
            </h3>
            <p>
              Cracks can occur anywhere in the house — the building&apos;s exterior and interior walls, roof, ceiling, etc. Many factors are responsible for cracks out of which inferior quality building materials and carelessly supervised masonry jobs are the primary ones. While some cracks are minor and can be repaired easily, a few indicate major damage which may lead to the collapse of walls, ceiling, and roofing. It is important to understand that crack is a vast topic since there are various types and causes. For example:
            </p>
            <p>
              <strong className="font-semibold text-primary">Under-construction Property:</strong> In an under-construction house, curing the bricks properly before plastering is essential for the building&apos;s longevity. There is a specific time of curing for every construction material. Before any further construction, a minimum curing of 7 days is required for the walls. If not, cracks develop in walls.
            </p>
            <p>
              <strong className="font-semibold text-primary">Newly built house:</strong> Proper ventilation in a newly-built house helps in removing excess heat and moisture. Cracks in walls and ceiling occur if room temperature varies significantly without the excess heat and moisture being able to escape.
            </p>
          </div>

          {/* 2 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image3.jpeg" alt="Fan box provision" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">2. Fan box provision:</strong> Many times, there are small cracks in the ceiling fan box provision, resulting from inferior quality of construction. Also, sometimes either there is no fan box provision provided or improperly placed. It leads to the weakening of the RCC ceiling during the rework.
          </p>

          {/* 3 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image4.jpeg" alt="Gap around window frames" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">3. Gap around window frames:</strong> Gaps around window frames cause the most common damage inside the house. These gaps allow moisture, insects/termites to enter. Also, it leads to water seepage deteriorating the walls. Hence, it is important to fill in these gaps properly to prevent damages.
          </p>

          {/* 4 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image5.jpeg" alt="Gap around door frame" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">4. Gap around door frame:</strong> If these gaps are not filled with proper material, then fixing of the frame with the wall will not be firm and will act as insect / termite hub. It may also lead to moisture / water seepage. Therefore, it needs to be filled properly to avoid problems in future. Its rectification procedure is easy, cost-effective and less time-consuming.
          </p>

          {/* 5 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image6.jpeg" alt="Hollow flooring" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">5. Hollow flooring:</strong> Hollowness can lead to cracks in flooring &amp; looseness from bed mortar. This can lead to water intrusion through cracks and which can create further problems in other associated or attached areas and damp/ seepage issues.
          </p>

          {/* 6 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image7.jpeg" alt="Grout problems" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <div className="flex flex-col gap-2">
            <p>
              <strong className="font-bold text-primary">6. Grout Problems:</strong> If proper grouting is not provided at the joints, such as between the drain outlet pipe and floor tiles, then there will be moisture / seepage and spread through junction.
            </p>
            <p>
              This will ultimately lead to unhealthy &amp; unhygienic condition for residents and can lead to deterioration at below storey ceiling surface in due course of time.
            </p>
          </div>

          {/* 7 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image8.jpeg" alt="Electrical wiring problems" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">7. Electrical wiring problems:</strong> Outdated or improper wiring leads to overheating, current loss, as well as a potential fire hazard. Also, improper dressing of wire can lead to overheating &amp; current loss and can create inconvenience during repair or maintenance. Factors like excessive dust and high temperature contribute to the house&apos;s wiring lifespan. Electrical issues such as electric leakage, damaged insulation, and overheating of wires are other major problems. In case of defects in electrical wires, they can cause hazards in the house and may even take human life in some cases.
          </p>

          {/* 8 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image9.jpeg" alt="Improper drainage for outflow of water" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <div className="flex flex-col gap-2">
            <p>
              <strong className="font-bold text-primary">8. No proper drainage for the outflow of water:</strong> Improper drainage system leads to the stagnation of water inside your house and surrounding areas resulting in damage to your home. Moreover, there is a significant rise in pest problems as the building becomes swampy and messy from inside out. To identify a poor drainage system, you must look for the following signs:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>Clogged roof / bathroom / kitchen / balcony outlets</li>
              <li>Breeding of mosquitoes in puddling water within the premise</li>
              <li>Dead grass and fallen leaves choking the adjoining drains</li>
              <li>Excessive erosion of garden soil</li>
            </ul>
          </div>

          {/* 9 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image10.jpeg" alt="Improper ventilation" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">9. Improper Ventilation:</strong> Poor ventilation causes condensation within the house and the growth of microbes, since excess moisture does not get the passage to exit. This trapped moisture damages the walls and the basic fabric of the house. In the long run, it not only reduces the longevity of your property but also harms your family health in a slow but severe manner.
          </p>

          {/* Other possible damages */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image11.jpeg" alt="Other possible damages" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-base sm:text-lg font-bold text-primary font-display">
              Other possible damages:
            </h3>
            <p>
              <strong className="font-semibold text-primary">Weep holes:</strong> These are created as escape routes for water. But at times, if these holes are not cleaned or properly placed, it allows moisture to enter and damage the walls.
            </p>
            <p>
              <strong className="font-semibold text-primary">Concealed duct:</strong> Though placed for proper ventilation, when left without a trap door, concealed ducts lead to unwanted problems like improper ventilation and other maintenance issues.
            </p>
            <p>
              Having mentioned the possible damages that you must keep a check on, it is important to discuss how you can save your property from these problems.
            </p>
          </div>

          {/* Section 2 */}
          <h2 className="text-xl sm:text-2xl font-extrabold font-display text-primary pt-4 border-t border-brand-border/40">
            Inspect. Repair. Maintain.
          </h2>

          {/* 12 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image12.jpeg" alt="Crack and damp check" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">Crack and damp check:</strong> Always keep a check on internal and external cracks and dampness on the walls, roofs, ceiling, floor tiles, pillars, and other areas of your house. If you notice any such crack, do not delay in calling the experts and get it repaired immediately.
          </p>

          {/* 13 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image13.jpeg" alt="Proper ventilation" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">Proper ventilation:</strong> Ensure proper ventilation in your house for eliminating moisture buildup and keeping air moving. Ventilation helps move out excess moisture out of living areas, preventing microbial growth and damage to structures and furnishings.
          </p>

          {/* 14 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image14.jpeg" alt="Fill gaps around window and door frames" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">Fill the gaps between the window and door frames:</strong> Any gaps around the window and door frames have to be filled with proper material so that there is no inflow / seepage of moisture, water, or insects. Also, ensure all the latches, slides, and panels are in proper condition. Window maintenance is easy, cost-effective, and less time-consuming. So, better get it done annually.
          </p>

          {/* 15 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image15.jpeg" alt="Check and repair hollowness of flooring" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">Check and repair the hollowness of the flooring:</strong> The reason for checking for hollow spots in tiles is due to the possibility of either improper installation or other reasons for the bond of the tile to separate from the floor. If left unchecked, this can lead to the tile cracking and potentially breaking or damage. Aside from the aesthetics of such a result, it could also cause a tripping hazard. Do not overlook if you see any crack on the floor, even if it is minute, because what might look small to you can lead to major intrusion or seepage problems. Immediately call for the experts.
          </p>

          {/* 16 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image16.jpeg" alt="Checking grouts and repair" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">Checking grouts and repair:</strong> Over time, the grout at tile joints deteriorates, leading to water intrusion and ultimately damaging the house. Hence, it is vitally important to repair / grout whenever spotted.
          </p>

          {/* 17 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image17.jpeg" alt="Maintenance of electrical system" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">Maintenance of electrical system:</strong> For a smooth running of all the electric appliances and accessories in your house, and avoiding any sort of fire life endangering hazards, it is important to have proper maintenance of the electrical system, including the wirings. Change faulty wires without delay. Regular electrical checks avoid high repairing expenses.
          </p>

          {/* 18 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image18.jpeg" alt="Plumbing and drainage check" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">Plumbing and drainage check:</strong> Leakage or blockage is a nightmare that requires immediate repair. Sometimes, it gives rise to damp patches. Always check the rooftop water tank, pump, and internal plumbing pipeline. Moreover, check the faucets for any damage. Annual cleaning and inspection of the plumbing pipes / system is a must, along with a check for leakage under the kitchen sink, pipes, valves, etc. Here is how leakage/seepage detection is done in a residential building by experts, using IR technology:{" "}
            <a
              href="https://youtu.be/vMSyIxPL9r8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary font-semibold underline hover:text-primary"
            >
              https://youtu.be/vMSyIxPL9r8
            </a>
          </p>

          {/* 19 */}
          <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-brand-border/40 bg-white">
            <Image src="/images/blogs/image19.jpeg" alt="Trap door for concealed ducts" width={1200} height={700} className="w-full h-auto max-h-[460px] object-contain" unoptimized />
          </div>
          <p>
            <strong className="font-bold text-primary">Trap door for concealed ducts:</strong> Ensure the concealed ducts have trap doors to avoid problems, such as ventilation and access for maintenance.
          </p>

          {/* Bottom CTA */}
          <div className="mt-4 pt-6 border-t border-brand-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-semibold text-primary">
              Need a professional inspection for your home or property?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 bg-secondary hover:bg-secondary-light text-white font-bold rounded-full shadow-md transition-all text-xs uppercase tracking-wider shrink-0"
            >
              <span>Book Inspection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
