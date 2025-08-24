import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-[92vh]">
        <img src={"https://www.gstatic.com/youtube/src/web/htdocs/img/monkey.png"} alt="404" className="mx-auto md:w-70 w-50 my-4"/>
      <h1 className="sm:text-4xl text-2xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="mb-4 text-center">Oops! The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;
