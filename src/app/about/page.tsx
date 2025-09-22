export default function About() {
  return (
    <section className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-4 text-indigo-600">About DailyLens</h2>
      <p className="text-gray-700 mb-6">
        DailyLens is more than just a website—it’s a vision. We believe every day holds a story worth telling. 
        From travel adventures to quiet mornings with coffee, our mission is to document life through meaningful 
        images and authentic words. We aim to inspire, connect, and celebrate the beauty of the world through our lens.
      </p>
      <img
        src="/about.jpg"
        alt="Camera lens focus"
        className="rounded-2xl shadow-md mx-auto w-full max-w-2xl"
      />
    </section>
  );
}
