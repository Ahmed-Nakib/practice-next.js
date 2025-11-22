

const HomePage: React.FC = () => {
  return ( 
    <div className="text-center p-20 bg-white rounded-lg shadow-xl">
      <h1 className="text-4xl font-extrabold text-indigo-700 mb-4">
        স্বাগতম! আধুনিক ডিজাইন
      </h1>
      <p className="text-lg text-gray-600">
        এই পেইজটি Next.js, TypeScript এবং Tailwind CSS ব্যবহার করে তৈরি করা হয়েছে।
      </p>
      <div className="mt-8">
        <button className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md">
          শুরু করুন
        </button>
      </div>
    </div>
  );
}

export default HomePage;