// Client stories shown on the home page. The section stays hidden while this is empty.
//
// This repository is public: only add a client after they have agreed in writing
// to their name, words and video being on the website. Put the files in public/stories/.
export type Story = {
  name: string;
  about: string;
  quote: string;
  video: string;
  poster: string;
};

export const stories: Story[] = [
  { name: "Shannon", about: "on living with fatigue", quote: "I feel like a different person. I have energy to get going with my kid.", video: "/stories/shannon.mp4", poster: "/stories/shannon.jpg" },
  { name: "Juliette", about: "on headaches and tiredness", quote: "I don’t wake up in the morning and worry about how I’m going to feel.", video: "/stories/juliette.mp4", poster: "/stories/juliette.jpg" },
  { name: "Sophie", about: "on reacting to food", quote: "I don’t feel afraid. That’s the biggest thing.", video: "/stories/sophie.mp4", poster: "/stories/sophie.jpg" },
];
