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

export const stories: Story[] = [];
