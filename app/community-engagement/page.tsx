"use client";  // Ensure this is at the top of the file for client-side rendering

import { useState } from "react";

export default function CommunityEngagement() {
  const [selectedPollOption1, setSelectedPollOption1] = useState<string | null>(null);
  const [selectedPollOption3, setSelectedPollOption3] = useState<string | null>(null);
  const [comment, setComment] = useState<string>("");
  const [comments, setComments] = useState<string[]>([]);

  // Poll handler
  const handlePollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPollOption1 && selectedPollOption3) {
      alert(`You selected: ${selectedPollOption1} and ${selectedPollOption3}`);
    } else {
      alert("Please select an option from both polls!");
    }
  };

  // Comment handler
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment) {
      setComments([...comments, comment]);
      setComment(""); // Clear the input after submitting
    }
  };

  return (
    <main className="min-h-screen bg-[#f4f9f4] text-gray-800 font-sans px-6 py-8 space-y-12">
      <h2 className="text-3xl font-bold text-blue-700">Community Engagement</h2>
      <p className="text-lg text-gray-700 mt-4">
        Get involved with the SERA City community through various events, activities, and initiatives.
      </p>

      {/* Poll Section 1: Activity in public spaces */}
      <section className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h3 className="text-2xl font-semibold text-green-700">🏙️ Poll: What activity would you love to see in SERA City's public spaces?</h3>
        <form onSubmit={handlePollSubmit} className="space-y-4 mt-4">
          <div>
            <input
              type="radio"
              id="art-festivals"
              name="poll1"
              value="Art festivals"
              onChange={() => setSelectedPollOption1("Art festivals")}
              checked={selectedPollOption1 === "Art festivals"}
            />
            <label htmlFor="art-festivals" className="ml-2">Art festivals</label>
          </div>
          <div>
            <input
              type="radio"
              id="farmers-markets"
              name="poll1"
              value="Farmers’ markets"
              onChange={() => setSelectedPollOption1("Farmers’ markets")}
              checked={selectedPollOption1 === "Farmers’ markets"}
            />
            <label htmlFor="farmers-markets" className="ml-2">Farmers’ markets</label>
          </div>
          <div>
            <input
              type="radio"
              id="tech-workshops"
              name="poll1"
              value="Tech workshops"
              onChange={() => setSelectedPollOption1("Tech workshops")}
              checked={selectedPollOption1 === "Tech workshops"}
            />
            <label htmlFor="tech-workshops" className="ml-2">Tech workshops</label>
          </div>
          <div>
            <input
              type="radio"
              id="wellness-classes"
              name="poll1"
              value="Wellness classes"
              onChange={() => setSelectedPollOption1("Wellness classes")}
              checked={selectedPollOption1 === "Wellness classes"}
            />
            <label htmlFor="wellness-classes" className="ml-2">Wellness classes</label>
          </div>
        </form>
      </section>

      {/* Poll Section 2: Add new things to SERA City */}
      <section className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h3 className="text-2xl font-semibold text-green-700">🏙️ Poll: If you could add *one* new thing to SERA City, what would it be?</h3>
        <form onSubmit={handlePollSubmit} className="space-y-4 mt-4">
          <div>
            <input
              type="radio"
              id="rooftop-cafes"
              name="poll3"
              value="Rooftop cafés"
              onChange={() => setSelectedPollOption3("Rooftop cafés")}
              checked={selectedPollOption3 === "Rooftop cafés"}
            />
            <label htmlFor="rooftop-cafes" className="ml-2">Rooftop cafés</label>
          </div>
          <div>
            <input
              type="radio"
              id="outdoor-cinema"
              name="poll3"
              value="Outdoor cinema"
              onChange={() => setSelectedPollOption3("Outdoor cinema")}
              checked={selectedPollOption3 === "Outdoor cinema"}
            />
            <label htmlFor="outdoor-cinema" className="ml-2">Outdoor cinema</label>
          </div>
          <div>
            <input
              type="radio"
              id="eco-bike-lanes"
              name="poll3"
              value="Eco-bike lanes"
              onChange={() => setSelectedPollOption3("Eco-bike lanes")}
              checked={selectedPollOption3 === "Eco-bike lanes"}
            />
            <label htmlFor="eco-bike-lanes" className="ml-2">Eco-bike lanes</label>
          </div>
          <div>
            <input
              type="radio"
              id="art-mural-walls"
              name="poll3"
              value="Art mural walls"
              onChange={() => setSelectedPollOption3("Art mural walls")}
              checked={selectedPollOption3 === "Art mural walls"}
            />
            <label htmlFor="art-mural-walls" className="ml-2">Art mural walls</label>
          </div>
        </form>
      </section>

      {/* Comment Section */}
      <section className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h3 className="text-2xl font-semibold text-green-700">💬 Share Your Thoughts</h3>
        <form onSubmit={handleCommentSubmit} className="mt-4">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your comment here..."
            rows={4}
            className="w-full p-4 border rounded-lg border-gray-300"
          />
          <button type="submit" className="bg-blue-700 text-white px-6 py-3 rounded-lg mt-4">Submit Comment</button>
        </form>

        {/* Display Comments */}
        <div className="mt-8 space-y-4">
          <h4 className="text-xl font-semibold text-gray-700">Comments:</h4>
          {comments.length > 0 ? (
            comments.map((com, index) => (
              <div key={index} className="bg-gray-100 p-4 rounded-lg">
                <p className="text-gray-700">{com}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No comments yet.</p>
          )}
        </div>
      </section>
    </main>
  );
}
