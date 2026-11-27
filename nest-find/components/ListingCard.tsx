import {Listing} from "@/types/listing";
import Link from "next/link";
import Image from "next/image";
import {MapPin, BedDouble, Bath, BadgeCheck, HouseIcon} from "lucide-react"
import {usePathname, useSearchParams} from "next/navigation";
import {formatPrice} from "@/lib/currency";


export default function ListingCard({listing}: {listing: Listing}) {
    const firstImage = listing.images[0];
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const query = searchParams.toString();
    const from = `${pathname}${query ? `?${query}` : ""}`;
    const detailHref = `/listings/${listing._id}?from=${encodeURIComponent(from)}`;

    return (
        <Link href={detailHref} className="block min-w-0">
            <div className='group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1'>

                <div className='relative overflow-hidden aspect-video'>
                    {firstImage ? (
                        <Image
                            src={firstImage}
                            alt={listing.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className='object-cover transition-transform duration-700 group-hover:scale-110'
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted">
                            <HouseIcon className="h-10 w-10 text-muted-foreground" />
                        </div>
                    )}

                    {listing.verificationStatus === "verified" && (
                        <span className="absolute top-3 left-3 glass-strong text-xs font-other px-3 py-1 rounded-full flex items-center gap-1 text-primary">
                            <BadgeCheck size={14} /> Verified
                        </span>
                    )}

                    <span className="absolute top-3 right-3 glass text-xs font-other px-3 py-1 rounded-full">
                        /{listing.priceType.replace("per ", "")}
                    </span>
                </div>

                <div className='p-4 sm:p-6 space-y-3 sm:space-y-4 bg-background'>
                    <div className='flex items-start justify-between gap-2'>
                        <h3 className='min-w-0 text-lg sm:text-xl font-semibold group-hover:text-primary line-clamp-1'>
                            {listing.title}
                        </h3>
                        <p className='text-lg sm:text-xl font-other group-hover:text-primary shrink-0'>
                            {formatPrice(listing.price, listing.currency)}
                        </p>
                    </div>

                    <div className="flex justify-between items-center gap-3 font-other">
                        <div className="flex gap-2 shrink-0">
                            <p className="text-muted-foreground text-sm flex items-center gap-1">
                                <BedDouble className="w-5 h-5" />
                                {listing.bedrooms} bed
                            </p>
                            <p className="text-muted-foreground text-sm flex items-center gap-1">
                                <Bath className="w-5 h-5" />
                                {listing.bathrooms} bath
                            </p>
                        </div>

                        <p className='text-muted-foreground text-sm flex items-center gap-1 min-w-0'>
                            <MapPin className="w-5 h-5 shrink-0" />
                            <span className="truncate">{listing.location.city}, {listing.location.state}</span>
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    )
}
