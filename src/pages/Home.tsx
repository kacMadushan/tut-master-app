import TeacherCard from "../components/TeacherCard";

const HomePage = () => {
  return (
    <div className="py-8">
      <div className="mb-4">
        <input
          className="w-full rounded-md border border-gray-200 px-4 py-3"
          type="text"
          placeholder="Search..."
        />
      </div>
      <div className="flex items-center gap-x-2.5">
        <TeacherCard />
        <TeacherCard />
      </div>
    </div>
  );
};

export default HomePage;
