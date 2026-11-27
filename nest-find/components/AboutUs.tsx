import { ScrollTrigger } from "gsap/ScrollTrigger";
import {Bookmark, Search, Share2} from "lucide-react";
import gsap from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
const AboutUs = () => {

    gsap.registerPlugin(ScrollTrigger)
    const steps = [
        {
            icon: Search,
            title: "Browse & Filter",
            description: "Explore thousands of verified listings. Filter by type, price, location, and amenities."
        },
        {
            icon: Bookmark,
            title: "Save & Compare",
            description: "Save properties you love and revisit them to compare side by side at any time."
        },
        {
            icon: Share2,
            title: "Connect Directly",
            description: "Message or call owners and realtors directly — no middleman, no delays."
        },
    ]

    const containerRef = useRef<HTMLElement>(null)

    useGSAP(()=>{

        gsap.from(".fade-in-text", {
            opacity: 0,
            duration: 0.8,
            y: 20,
            stagger: 0.15,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            }
        })
    },{scope:containerRef})


    return (
        <section ref={containerRef} className="bg-background py-14 px-5 sm:px-8 lg:px-14 lg:py-20">
            <div className="container mx-auto text-center">
                <p className=" fade-in-text uppercase font-other text-muted-foreground text-md tracking-widest">
                    Simple Process
                </p>
                <h1 className="fade-in-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mt-2">
                    How NestFind Works
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mt-10 sm:mt-12">
                    {steps.map((step, idx) => (
                        <div key={idx} className="fade-in-text flex flex-col items-center">
                            <div className="rounded-2xl h-16 w-16 sm:h-20 sm:w-20 bg-foreground flex items-center justify-center mb-5">
                                <step.icon size={36} className="text-primary" />
                            </div>

                            <h3 className="text-2xl lg:text-3xl font-bold mb-2">
                                {step.title}
                            </h3>

                            <p className="font-other text-muted-foreground text-md leading-relaxed max-w-xs">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AboutUs
