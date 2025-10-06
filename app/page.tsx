import Image from "next/image"
import Link from "next/link"
import FeedbackForm from "@/components/feedback-form"
import ContactForm from "@/components/contact-form"

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-xl border">
        <Image
          src={"/images/hero-garden.jpg"}
          alt="Lush herbal garden with medicinal plants"
          width={1600}
          height={800}
          className="h-[360px] w-full object-cover md:h-[440px]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-background/10" />
        <div className="absolute inset-0 flex items-end">
          <div className="w-full p-6 md:p-8">
            <h1 className="text-balance text-3xl font-semibold md:text-4xl">
              Explore Ayurveda through a living, virtual herbal garden
            </h1>
            <p className="mt-2 max-w-2xl text-pretty text-muted-foreground">
              Walk a 3D garden of traditional medicinal plants, learn their uses and cultivation, take a quiz, and get
              personalized guidance. Educational only—not medical advice.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link className="rounded-md bg-primary px-4 py-2 text-primary-foreground" href="/garden">
                Explore 3D Garden
              </Link>
              <Link className="rounded-md border border-accent text-accent px-4 py-2 hover:bg-accent/10" href="/quiz">
                Take Herbal Quiz
              </Link>
              <Link className="rounded-md border px-4 py-2" href="/chat">
                Ask the Chatbot
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="overflow-hidden rounded-xl border">
          <Image
            src={"/images/plant-mix.jpg"}
            alt="Close-up of medicinal plant leaves and flowers"
            width={600}
            height={300}
            className="h-40 w-full object-cover"
          />
          <div className="p-4">
            <h3 className="mb-1 font-medium">Plant Details</h3>
            <p className="text-sm text-muted-foreground">
              Cultural stories, health benefits, preparations, and safe use considerations.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border">
          <Image
            src={"/images/herbal-quiz.jpg"}
            alt="Notebook and herbs representing a quiz"
            width={600}
            height={300}
            className="h-40 w-full object-cover"
          />
          <div className="p-4">
            <h3 className="mb-1 font-medium">Quiz & Recommendations</h3>
            <p className="text-sm text-muted-foreground">Answer a few questions to discover suitable herbs.</p>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border">
          <Image
            src={"/images/ayurveda-guide.jpg"}
            alt="Ayurvedic guide and medicinal preparations"
            width={600}
            height={300}
            className="h-40 w-full object-cover"
          />
          <div className="p-4">
            <h3 className="mb-1 font-medium">AI Assistant</h3>
            <p className="text-sm text-muted-foreground">
              Ask questions about plants and traditions, with citations and safety guardrails.
            </p>
          </div>
        </div>
      </section>

      {/* Flowchart preview using provided Source URL */}
      <section className="rounded-xl border bg-card">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="p-6">
            <h2 className="text-balance text-2xl font-semibold">How it works</h2>
            <p className="mt-2 text-pretty text-muted-foreground">
              Start at the Home page, read the Welcome Message, then choose to explore the 3D Garden, take the Herbal
              Quiz, get a personalized guide, or chat with the AI assistant.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link className="rounded-md bg-primary px-4 py-2 text-primary-foreground" href="/guide">
                Personalized Guide
              </Link>
              <Link className="rounded-md border px-4 py-2" href="/about">
                Learn more
              </Link>
            </div>
          </div>
          <div className="relative min-h-[240px]">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20Diagram.drawio1-ucmnuFmvFIButNiNU31hZbxPi9fO8K.png"
              alt="Website flowchart for the herbal garden experience"
              className="h-full w-full rounded-b-xl object-cover md:rounded-b-none md:rounded-r-xl"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold">Feedback</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Rate the experience out of 10 and leave a short review to help future visitors.
          </p>
          <FeedbackForm />
        </div>
        <div className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold">Contact Us</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Share your doubts, questions, or advice directly with our team.
          </p>
          <ContactForm />
        </div>
      </section>
    </div>
  )
}
