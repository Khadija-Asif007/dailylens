export default function Home() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-4 text-indigo-600">Welcome to DailyLens</h2>
      <p className="text-lg mb-6 text-gray-700">
        Through DailyLens, we capture everyday stories, emotions, and experiences from unique perspectives. 
        Whether it’s a fleeting smile, a breathtaking sunset, or the hustle of city life, our goal is to 
        turn simple moments into timeless memories.
      </p>
      <img
        src="/home.jpg"
        alt="Sunset through a lens"
        className="rounded-2xl shadow-md mx-auto w-full max-w-3xl"
      />
    </section>
  );
}
