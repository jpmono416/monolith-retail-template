import { businessInfo, openingHoursSummary } from '@/content/business';

export function VisitSection() {
  return (
    <section id="visit" className="scroll-mt-24">
      <div className="mb-8 max-w-2xl">
        <h2 className="text-2xl sm:text-3xl">Visit us</h2>
        <p className="text-muted-foreground mt-3 leading-relaxed">
          Find us on St Alkmond&apos;s Place in Shrewsbury town centre — a short walk from the
          market square.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="overflow-hidden rounded-xl border border-border/60">
          <iframe
            title="The Enchanted Labyrinth location map"
            src={businessInfo.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-64 w-full sm:h-80 lg:h-full lg:min-h-[22rem]"
          />
        </div>

        <div className="flex flex-col justify-center space-y-8">
          <address className="not-italic">
            <p className="text-lg leading-relaxed">
              {businessInfo.addressLine1}
              <br />
              {businessInfo.addressLine2}
            </p>
          </address>

          <dl className="space-y-3 text-sm sm:text-base">
            <div>
              <dt className="text-muted-foreground">Phone</dt>
              <dd className="mt-1 font-medium">{businessInfo.phone}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="mt-1 font-medium">
                <a
                  href={`mailto:${businessInfo.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {businessInfo.email}
                </a>
              </dd>
            </div>
          </dl>

          <div>
            <h3 className="text-lg">Opening hours</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="text-muted-foreground">{openingHoursSummary.weekdaysLabel}</span>
                <span className="font-medium">{openingHoursSummary.weekdaysHours}</span>
              </li>
              <li className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="text-muted-foreground">{openingHoursSummary.sundayLabel}</span>
                <span className="font-medium">{openingHoursSummary.sundayHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
