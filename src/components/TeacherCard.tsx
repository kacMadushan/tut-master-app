import Avatar from "./Avatar";

const TeacherCard = () => {
  return (
    <div className="max-w-xl rounded-md bg-gray-100 p-4">
      <div className="flex items-center justify-center gap-x-4">
        <Avatar />
        <div className="flex flex-1 flex-col gap-y-2.5">
          <div>
            <h4 className="text-4xl font-semibold">Scott Moss</h4>
            <span className="font-medium">Netflix</span>
            <div className="flex items-center gap-x-2.5">
              <button className="flex size-10 items-center justify-center rounded-md bg-gray-300">
                G
              </button>
              <button className="flex size-10 items-center justify-center rounded-md bg-gray-300">
                G
              </button>
              <button className="flex size-10 items-center justify-center rounded-md bg-gray-300">
                G
              </button>
            </div>
          </div>
          <p>
            Scott is a senior software engineer at Netflix. Formerly the CEO and
            Co-founder of Superfilter AI. He’s spent years as a VC investing in
            AI startups, and founding and leading a devtools startup. He’s a
            2-time YC founder that loves building things people obsess about.
            Outside of the grind, Scott loves to game and play basketball and
            spend time with his family out in California
          </p>
          <div className="flex items-center gap-x-2.5">
            <button className="cursor-pointer rounded-md bg-gray-900 px-4 py-3 font-medium text-gray-50">
              View Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherCard;
