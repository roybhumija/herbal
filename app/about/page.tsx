export default function AboutPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">About This Project</h1>
      <p className="text-muted-foreground">
        This platform follows the flowchart to offer a welcome message, 3D garden exploration, plant details (cultural
        story and health benefits), personalized Ayurvedic guide with recommendations, a general herbal quiz, and an AI
        chatbot for learning.
      </p>
      <figure className="rounded-md border p-3">
        <img
          src="/images/flowchart.png"
          alt="Flowchart of the Interactive Virtual Herbal Garden website structure"
          className="mx-auto h-auto max-w-full"
        />
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">Provided flowchart</figcaption>
      </figure>
    </div>
  )
}
