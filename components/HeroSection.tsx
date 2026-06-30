import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

const HeroSection = () => {
  return (
    <div className="library-hero-card shadow-soft-md mb-10 md:mb-16">
      <div className="library-hero-content">
        {/* Left Column: Heading, description, and action button */}
        <div className="library-hero-text">
          <h1 className="library-hero-title">Your Library</h1>
          <p className="library-hero-description">
            Convert your books into interactive AI conversations. Listen, learn,
            and discuss your favorite reads.
          </p>
          <Link
            href="/books/new"
            className="library-cta-primary shadow-soft-sm"
          >
            <Plus className="size-5" />
            <span>Add new book</span>
          </Link>
        </div>

        {/* Center Column: Mobile Illustration */}
        <div className="library-hero-illustration">
          <Image
            src="/assets/hero-illustration.png"
            alt="Vintage books and globe"
            width={260}
            height={170}
            className="object-contain"
            priority
          />
        </div>

        {/* Center Column: Desktop Illustration */}
        <div className="library-hero-illustration-desktop">
          <Image
            src="/assets/hero-illustration.png"
            alt="Vintage books and globe"
            width={380}
            height={250}
            className="object-contain"
            priority
          />
        </div>

        {/* Right Column: White Steps Card */}
        <div className="library-steps-card min-w-[280px] lg:min-w-[320px] flex flex-col gap-5 shadow-soft-sm p-6 rounded-[14px]">
          {/* Step 1 */}
          <div className="library-step-item">
            <div className="library-step-number">1</div>
            <div className="flex flex-col justify-center">
              <h3 className="library-step-title">Upload PDF</h3>
              <span className="library-step-description opacity-75">
                Add your book file
              </span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="library-step-item">
            <div className="library-step-number">2</div>
            <div className="flex flex-col justify-center">
              <h3 className="library-step-title">AI Processing</h3>
              <span className="library-step-description opacity-75">
                We analyze the content
              </span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="library-step-item">
            <div className="library-step-number">3</div>
            <div className="flex flex-col justify-center">
              <h3 className="library-step-title">Voice Chat</h3>
              <span className="library-step-description opacity-75">
                Discuss with AI
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
